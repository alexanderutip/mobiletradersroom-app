import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, FormControlLabel, Checkbox } from '@mui/material';
import {
    MAX_COUNTRY_SUGGESTIONS,
    MAX_REGISTRATION_PASSWORD_LENGTH,
    MAX_EMAIL_LENGTH,
    COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS
} from '../../constants';
import { Button, Input } from 'shared/ui';
import { ControlledInput, setServerValidationErrors, type FieldNameMapping } from 'shared/lib/forms';
import { useRegister } from '../../api/use-register';
import { useVerifyEmail } from '../../api/use-verify-email';
import { useTranslation } from 'shared/lib/i18n';
import { useCountriesQuery, Country } from 'entities/country';
import { useDocumentsQuery } from 'entities/document';
import { configService } from 'shared/lib/config';
import { isRegistrationEmailValid, isRegistrationPasswordValid } from '../../lib/registration-validation';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { createRegistrationSchema } from '../../lib/registration-schema';
import { localStorage } from 'shared/lib/storage';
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

interface RegistrationFormData {
    email: string;
    password: string;
    passwordRepeat: string;
    firstName: string;
    lastName: string;
    country: string;
    phone: string;
}

export const RegistrationForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [countrySearchQuery, setCountrySearchQuery] = useState('');
    const [showCountrySuggestions, setShowCountrySuggestions] = useState(false);
    const [documentAgreements, setDocumentAgreements] = useState<Record<string, boolean>>({});

    const registerMutation = useRegister();
    const verifyEmailMutation = useVerifyEmail();
    const { data: allCountries } = useCountriesQuery();
    const { data: documents } = useDocumentsQuery();

    const blockAccessConfig = configService.getBlockAccessByCountries();
    const { blockReg } = blockAccessConfig;
    const blockedCountries = blockAccessConfig.countries;

    const {
        control,
        handleSubmit,
        setError,
        clearErrors,
        setValue,
        trigger,
        watch,
        formState: { isSubmitting, errors }
    } = useForm<RegistrationFormData>({
        resolver: zodResolver(createRegistrationSchema(t)),
        defaultValues: {
            email: '',
            password: '',
            passwordRepeat: '',
            firstName: '',
            lastName: '',
            country: '',
            phone: ''
        },
        mode: 'onBlur'
    });

    const formData = watch();
    const phone = watch('phone');
    const email = watch('email');

    useEffect(() => {
        const savedEmail = localStorage.get('lastEmail');
        if (savedEmail) {
            setValue('email', savedEmail);
        }
    }, [setValue]);

    useEffect(() => {
        if (email) {
            localStorage.set('lastEmail', email);
        }
    }, [email]);

    const filteredSuggestions = useMemo(() => {
        if (!allCountries) {
            return [];
        }

        let filtered = allCountries;

        if (countrySearchQuery.trim().length > 0) {
            const lowerQuery = countrySearchQuery.toLowerCase().trim();
            filtered = allCountries.filter(
                (countryItem) => countryItem.name.toLowerCase().includes(lowerQuery)
                    || countryItem.code.toLowerCase().includes(lowerQuery)
            );
        }

        if (blockReg) {
            const blockedCountriesUpper = blockedCountries.map((code) => code.toUpperCase());
            filtered = filtered.filter(
                (countryItem) => !blockedCountriesUpper.includes(countryItem.code.toUpperCase())
            );
        }

        return filtered.slice(0, MAX_COUNTRY_SUGGESTIONS).sort((a, b) => a.name.localeCompare(b.name));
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
        if (isRegistrationEmailValid(formData.email)) {
            try {
                const response = await verifyEmailMutation.mutateAsync(formData.email);
                if (!response.available) {
                    setError('email', {
                        type: 'manual',
                        message: t('auth.emailTaken')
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

        if (previousCountryCode && value !== selectedCountry?.name) {
            const phoneWasFilled = phone.trim().length > 0;
            if (!phoneWasFilled) {
                setValue('phone', '');
            }
        }
    };

    const isFormValid = (): boolean => {
        const hasRequiredFields = Boolean(
            formData.email
            && formData.password
            && formData.passwordRepeat
            && formData.firstName
            && formData.lastName
        );

        const fieldsValid
            = isRegistrationEmailValid(formData.email)
            && isRegistrationPasswordValid(formData.password)
            && formData.password === formData.passwordRepeat
            && formData.firstName.trim().length > 0
            && formData.lastName.trim().length > 0;

        const documentsValid = documents
            ? documents.every((doc) => documentAgreements[doc.id] === true)
            : true;

        const countryValid = formData.country === 'Default' || formData.country.trim().length > 0;

        // Исключаем ошибку root из проверки, так как она не должна блокировать отправку формы
        const fieldErrors = Object.keys(errors).filter((key) => key !== 'root');

        return hasRequiredFields && fieldsValid && documentsValid && countryValid && fieldErrors.length === 0;
    };

    const onSubmit = async (data: RegistrationFormData) => {
        try {
            await registerMutation.mutateAsync({
                email: data.email,
                password: data.password,
                passwordRepeat: data.passwordRepeat,
                name: data.firstName,
                surname: data.lastName,
                country: data.country === 'Default' || !selectedCountry ? undefined : selectedCountry.code,
                phone: data.phone || undefined
            });

            navigate('/email-verification', { state: { email: data.email } });
        } catch (error) {
            // Сохранение данных запроса и ответа для отладки
            if (error && typeof error === 'object' && 'response' in error) {
                const errorWithResponse = error as { response?: { data?: unknown; config?: unknown } };
                const requestResponseData = {
                    timestamp: new Date().toISOString(),
                    request: errorWithResponse.response?.config || null,
                    response: errorWithResponse.response?.data || null
                };
                // Сохраняем в localStorage для последующего извлечения
                localStorage.set('last_registration_error', requestResponseData);
            }

            const fieldMapping: FieldNameMapping = {
                name: 'firstName',
                surname: 'lastName'
            };
            const validationResult = setServerValidationErrors(error, setError, fieldMapping);

            if (validationResult.hasFieldErrors) {
                // Ошибки уже установлены через setError, React Hook Form обновит состояние автоматически
                // Не нужно вызывать trigger, так как это может перезаписать серверные ошибки клиентской валидацией
            } else {
                // Если нет ошибок полей, показываем общую ошибку
                const errorMessage = validationResult.description || handleApiError(error).message;
                setError('root', {
                    type: 'manual',
                    message: errorMessage
                });
            }
        }
    };

    return (
        <StyledForm onSubmit={handleSubmit(onSubmit)}>
            <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                    <Input
                        {...field}
                        label={t('auth.email')}
                        type="email"
                        fullWidth
                        autoComplete="email"
                        autoCapitalize="none"
                        maxLength={MAX_EMAIL_LENGTH}
                        error={fieldState.error?.message}
                        onChange={(e) => {
                            field.onChange(e);
                            // Очищаем ошибку при изменении поля
                            if (fieldState.error) {
                                clearErrors('email');
                            }
                        }}
                        onBlur={() => {
                            field.onBlur();
                            handleEmailBlur();
                        }}
                    />
                )}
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
                name="passwordRepeat"
                control={control}
                label={t('auth.passwordRepeat')}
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
            />

            <ControlledInput
                name="lastName"
                control={control}
                label={t('auth.lastName')}
                type="text"
                fullWidth
                autoComplete="family-name"
            />

            <StyledCountryContainer>
                <Controller
                    name="country"
                    control={control}
                    render={({ field, fieldState }) => (
                        <>
                            <Input
                                {...field}
                                label={t('auth.country')}
                                type="text"
                                onChange={(e) => {
                                    field.onChange(e);
                                    handleCountryChange(e.target.value);
                                }}
                                onBlur={() => {
                                    field.onBlur();
                                    setTimeout(() => {
                                        if (!document.activeElement?.closest('.country-suggestions')) {
                                            setShowCountrySuggestions(false);
                                        }
                                    }, COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS);
                                }}
                                onFocus={() => {
                                    setShowCountrySuggestions(true);
                                }}
                                error={fieldState.error?.message}
                                fullWidth
                                autoComplete="country"
                                placeholder="Default"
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
                    {errors.root.message}
                </Alert>
            )}

            <StyledButtonsContainer>
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate(-1)}
                >
                    {t('auth.back')}
                </Button>
                <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    disabled={isSubmitting || !isFormValid()}
                >
                    {isSubmitting ? t('auth.register') + '...' : t('auth.register')}
                </Button>
            </StyledButtonsContainer>
        </StyledForm>
    );
};
