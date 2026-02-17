import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, FormControlLabel, Checkbox } from '@mui/material';
import { AxiosError } from 'axios';
import { useEffect, useMemo, useState, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { useCountriesQuery, Country } from 'entities/country';
import { useDocumentsQuery } from 'entities/document';

import { SUGGESTIONS_CONTAINER_DATA_ATTR } from 'shared/constants';
import { configService } from 'shared/lib/config';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { ControlledInput, setServerValidationErrors, type FieldNameMapping } from 'shared/lib/forms';
import { useTranslation } from 'shared/lib/i18n';
import { localStorage } from 'shared/lib/storage';
import { Button, Input } from 'shared/ui';

import { useRegister } from '../../api/use-register';
import { useVerifyEmail } from '../../api/use-verify-email';
import {
    MAX_REGISTRATION_PASSWORD_LENGTH,
    MAX_EMAIL_LENGTH,
    COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS
} from '../../constants';
import { createRegistrationSchema } from '../../lib/registration-schema';
import { isRegistrationEmailValid } from '../../lib/registration-validation';
import { useRegistrationCountryDetection } from '../../model/use-registration-country-detection';

import type { RegistrationFormData } from './types';

import {
    StyledForm,
    StyledCountryContainer,
    StyledSuggestions,
    StyledSuggestionButton,
    StyledDocumentsContainer,
    StyledDocumentsHeader,
    StyledDocumentItem,
    StyledDocumentLabel,
    StyledDocumentLink,
    StyledButtonsContainer
} from './styled';

export const RegistrationForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [countrySearchQuery, setCountrySearchQuery] = useState('');
    const [showCountrySuggestions, setShowCountrySuggestions] = useState(false);
    const [documentAgreements, setDocumentAgreements] = useState<Record<string, boolean>>({});
    const countrySuggestionsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const countryContainerRef = useRef<HTMLDivElement>(null);
    const initialCountrySetRef = useRef(false);

    const registerMutation = useRegister();
    const { isPending } = registerMutation;
    const verifyEmailMutation = useVerifyEmail();
    const { data: allCountries } = useCountriesQuery();
    const { detectedCountryCode, isDetectingCountry } = useRegistrationCountryDetection();
    const { data: documents } = useDocumentsQuery();

    const blockAccessConfig = configService.getBlockAccessByCountries();
    const { blockReg } = blockAccessConfig;
    const blockedCountries = blockAccessConfig.countries;

    const {
        control,
        handleSubmit,
        setError,
        setValue,
        clearErrors,
        watch,
        trigger,
        formState: { errors, isValid }
    } = useForm<RegistrationFormData>({
        resolver: zodResolver(createRegistrationSchema()),
        defaultValues: {
            email: localStorage.get('lastEmail') || '',
            password: '',
            firstName: '',
            lastName: '',
            country: '',
            phone: ''
        },
        mode: 'onChange'
    });

    useEffect(() => {
        trigger();
    }, [trigger]);

    const email = watch('email');
    const phone = watch('phone');

    const filteredSuggestions = useMemo(() => {
        if (!allCountries) {
            return [];
        }

        const query = countrySearchQuery.trim().toLowerCase();
        let filtered = allCountries;

        if (query.length > 0) {
            filtered = allCountries.filter(
                (countryItem) => countryItem.name.toLowerCase().includes(query)
                    || countryItem.code.toLowerCase().includes(query)
            );
        }

        filtered = filtered.filter((countryItem) => countryItem.name !== 'Default');

        if (blockReg) {
            const blockedCountriesUpper = blockedCountries.map((code) => code.toUpperCase());
            filtered = filtered.filter(
                (countryItem) => !blockedCountriesUpper.includes(countryItem.code.toUpperCase())
            );
        }

        return filtered.sort((a, b) => a.name.localeCompare(b.name));
    }, [allCountries, countrySearchQuery, blockReg, blockedCountries]);

    useEffect(() => {
        if (documents) {
            const initialAgreements: Record<string, boolean> = {};
            documents.forEach((doc) => {
                initialAgreements[doc.id] = false;
            });
            setDocumentAgreements(initialAgreements);
        }
    }, [documents]);

    useEffect(() => {
        if (
            initialCountrySetRef.current
            || !detectedCountryCode
            || !allCountries
            || allCountries.length === 0
        ) {
            return;
        }

        const codeUpper = detectedCountryCode.toUpperCase();
        const matched = allCountries.find(
            (c) => c.code.toUpperCase() === codeUpper && c.name !== 'Default'
        );

        if (matched) {
            initialCountrySetRef.current = true;
            setSelectedCountry(matched);
            setValue('country', matched.name);
            const phoneCode = matched.phoneCode.startsWith('+')
                ? matched.phoneCode
                : `+${matched.phoneCode}`;
            setValue('phone', phoneCode);
        }
    }, [detectedCountryCode, allCountries, setValue]);

    useEffect(() => {
        if (selectedCountry) {
            const phoneCode = selectedCountry.phoneCode.startsWith('+')
                ? selectedCountry.phoneCode
                : `+${selectedCountry.phoneCode}`;
            setValue('phone', phoneCode);
            setValue('country', selectedCountry.name);
            setShowCountrySuggestions(false);
            setCountrySearchQuery('');
        }
    }, [selectedCountry, setValue]);

    useEffect(() => () => {
        if (countrySuggestionsTimeoutRef.current) {
            clearTimeout(countrySuggestionsTimeoutRef.current);
            countrySuggestionsTimeoutRef.current = null;
        }
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const { target } = event;

            if (target instanceof Element && target.closest(`[${SUGGESTIONS_CONTAINER_DATA_ATTR}]`)) {
                return;
            }

            setShowCountrySuggestions(false);
        };

        document.addEventListener('mousedown', handleClickOutside, true);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside, true);
        };
    }, []);

    const handleCountrySelect = (countryItem: Country) => {
        setSelectedCountry(countryItem);
    };

    const handleDocumentToggle = (docId: string) => {
        setDocumentAgreements((prev) => ({
            ...prev,
            [docId]: !prev[docId]
        }));
    };

    const handleEmailBlur = async () => {
        if (isRegistrationEmailValid(email)) {
            try {
                const response = await verifyEmailMutation.mutateAsync(email);
                if (!response.available) {
                    setError('email', {
                        type: 'manual',
                        message: 'auth.emailTaken'
                    });
                }
            } catch {}
        }
    };

    const handleCountryChange = (value: string) => {
        const previousCountryCode = selectedCountry?.code;
        setSelectedCountry(null);
        setCountrySearchQuery(value);
        setShowCountrySuggestions(true);
        clearErrors('country');

        if (value === '') {
            setValue('phone', '');
        } else if (previousCountryCode && value !== selectedCountry?.name) {
            const phoneWasFilled = phone.trim().length > 0;
            if (!phoneWasFilled) {
                setValue('phone', '');
            }
        }
    };

    const handleCountryBlur = (value: string) => {
        const trimmed = value.trim();

        if (!allCountries || allCountries.length === 0) {
            return;
        }

        if (trimmed === '') {
            clearErrors('country');

            return;
        }

        const matched = allCountries.find(
            (c) => c.name !== 'Default'
                && (c.name.toLowerCase() === trimmed.toLowerCase()
                    || c.code.toLowerCase() === trimmed.toLowerCase())
        );

        if (matched) {
            setSelectedCountry(matched);
            setValue('country', matched.name);
            const phoneCode = matched.phoneCode.startsWith('+')
                ? matched.phoneCode
                : `+${matched.phoneCode}`;
            setValue('phone', phoneCode);
            clearErrors('country');
        } else {
            setError('country', { type: 'manual', message: 'auth.chooseCountryFromList' });
        }
    };

    const isFormValid = (): boolean => {
        const documentsValid = documents
            ? documents.every((doc) => documentAgreements[doc.id] === true)
            : true;

        return isValid && documentsValid;
    };

    const submitForm = async (data: RegistrationFormData) => {
        try {
            await registerMutation.mutateAsync({
                email: data.email,
                password: data.password,
                passwordRepeat: data.password,
                name: data.firstName,
                surname: data.lastName,
                country: selectedCountry ? selectedCountry.code : undefined,
                phone: data.phone || undefined
            });

            navigate('/email-verification', { state: { email: data.email } });
        } catch (error) {
            if (!(error instanceof Error) && !(error instanceof AxiosError)) {
                return;
            }

            if (error instanceof AxiosError) {
                const requestResponseData = {
                    timestamp: new Date().toISOString(),
                    request: error.config || null,
                    response: error.response?.data || null
                };
                localStorage.set('last_registration_error', requestResponseData);
            }

            const fieldMapping: FieldNameMapping = {
                name: 'firstName',
                surname: 'lastName'
            };
            const validationResult = setServerValidationErrors(
                error,
                setError,
                fieldMapping
            );

            if (!validationResult.hasFieldErrors) {
                const apiError = handleApiError(error);
                const errorMessage = validationResult.description || apiError.message || 'auth.serviceUnavailable';
                setError('root', {
                    type: 'manual',
                    message: errorMessage
                });
            }
        }
    };

    return (
        <StyledForm onSubmit={handleSubmit(submitForm)}>
            <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => {
                    const shouldShowError = fieldState.isDirty
                        || fieldState.isTouched
                        || fieldState.error?.type === 'manual'
                        || fieldState.error?.type === 'server';
                    const errorMessage = shouldShowError && fieldState.error?.message
                        ? t(fieldState.error.message) : undefined;

                    return (
                        <Input
                            {...field}
                            label={t('auth.email')}
                            type="email"
                            fullWidth
                            autoComplete="email"
                            autoCapitalize="none"
                            maxLength={MAX_EMAIL_LENGTH}
                            error={errorMessage}
                            showClearButton
                            onChange={(e) => {
                                field.onChange(e);
                                if (e.target.value) {
                                    localStorage.set('lastEmail', e.target.value);
                                } else {
                                    localStorage.remove('lastEmail');
                                }
                            }}
                            onBlur={() => {
                                field.onBlur();
                                handleEmailBlur();
                            }}
                        />
                    );
                }}
            />

            <ControlledInput
                name="password"
                control={control}
                label={t('auth.password')}
                type="password"
                fullWidth
                autoComplete="new-password"
                showPasswordToggle
                maxLength={MAX_REGISTRATION_PASSWORD_LENGTH}
            />

            <ControlledInput
                name="firstName"
                control={control}
                label={t('auth.firstName')}
                type="text"
                fullWidth
                autoComplete="given-name"
                showClearButton
            />

            <ControlledInput
                name="lastName"
                control={control}
                label={t('auth.lastName')}
                type="text"
                fullWidth
                autoComplete="family-name"
                showClearButton
            />

            <StyledCountryContainer
                ref={countryContainerRef}
                {...{ [SUGGESTIONS_CONTAINER_DATA_ATTR]: true }}
            >
                <Controller
                    name="country"
                    control={control}
                    render={({ field, fieldState }) => (
                        <>
                            <Input
                                {...field}
                                label={t('auth.country')}
                                type="text"
                                showClearButton
                                onChange={(e) => {
                                    field.onChange(e);
                                    handleCountryChange(e.target.value);
                                }}
                                onBlur={(e) => {
                                    handleCountryBlur(field.value);
                                    field.onBlur();

                                    if (countrySuggestionsTimeoutRef.current) {
                                        clearTimeout(countrySuggestionsTimeoutRef.current);
                                    }

                                    const blurRelatedTarget = e.relatedTarget;

                                    countrySuggestionsTimeoutRef.current = setTimeout(() => {
                                        const focusInSuggestions = document.activeElement?.closest('.country-suggestions');
                                        const focusInCountryField
                                            = countryContainerRef.current?.contains(document.activeElement);

                                        const focusMovedInsideContainer = blurRelatedTarget !== null
                                            && countryContainerRef.current?.contains(blurRelatedTarget);

                                        if (!focusInSuggestions && !focusInCountryField && !focusMovedInsideContainer) {
                                            setShowCountrySuggestions(false);
                                        }

                                        countrySuggestionsTimeoutRef.current = null;
                                    }, COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS);
                                }}
                                onFocus={() => {
                                    setShowCountrySuggestions(true);
                                }}
                                error={fieldState.error?.message ? t(fieldState.error.message) : undefined}
                                fullWidth
                                autoComplete="country"
                                placeholder={isDetectingCountry ? t('auth.detectingCountry') : undefined}
                            />
                            {showCountrySuggestions && filteredSuggestions.length > 0 && (
                                <StyledSuggestions className="country-suggestions">
                                    {filteredSuggestions.map((countryItem) => (
                                        <StyledSuggestionButton
                                            key={countryItem.id}
                                            type="button"
                                            onMouseDown={(e) => {
                                                e.preventDefault();
                                                handleCountrySelect(countryItem);
                                            }}
                                        >
                                            {countryItem.name}
                                        </StyledSuggestionButton>
                                    ))}
                                </StyledSuggestions>
                            )}
                        </>
                    )}
                />
            </StyledCountryContainer>

            <ControlledInput
                name="phone"
                control={control}
                label={t('auth.phone')}
                type="tel"
                fullWidth
                autoComplete="tel"
                showClearButton
            />

            {!!(documents && documents.length > 0) && (
                <StyledDocumentsContainer>
                    <StyledDocumentsHeader>
                        {t('auth.agreeWithDocuments')}
                    </StyledDocumentsHeader>
                    {documents.map((doc) => (
                        <StyledDocumentItem key={doc.id}>
                            <FormControlLabel
                                control={(
                                    <Checkbox
                                        checked={documentAgreements[doc.id] || false}
                                        onChange={() => handleDocumentToggle(doc.id)}
                                    />
                                )}
                                label={(
                                    <StyledDocumentLabel>
                                        <StyledDocumentLink
                                            href={doc.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {doc.title}
                                        </StyledDocumentLink>
                                    </StyledDocumentLabel>
                                )}
                            />
                        </StyledDocumentItem>
                    ))}
                </StyledDocumentsContainer>
            )}

            {errors.root !== undefined && (
                <Alert severity="error">
                    {errors.root.message ? t(errors.root.message) : errors.root.message}
                </Alert>
            )}

            <StyledButtonsContainer>
                <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    disabled={isPending || !isFormValid()}
                >
                    {isPending ? t('auth.register') + '...' : t('auth.register')}
                </Button>
            </StyledButtonsContainer>
        </StyledForm>
    );
};
