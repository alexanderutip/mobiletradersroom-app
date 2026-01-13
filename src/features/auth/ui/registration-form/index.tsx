import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, FormControlLabel, Checkbox } from '@mui/material';
import {
    MAX_COUNTRY_SUGGESTIONS,
    MIN_SEARCH_QUERY_LENGTH,
    MAX_REGISTRATION_PASSWORD_LENGTH,
    MAX_EMAIL_LENGTH,
    COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS
} from '../../constants';
import { Button, Input } from 'shared/ui';
import { useRegister } from '../../api/use-register';
import { useVerifyEmail } from '../../api/use-verify-email';
import { useTranslation } from 'shared/lib/i18n';
import { useCountriesSearchQuery, Country } from 'entities/country';
import { useDocumentsQuery } from 'entities/document';
import { configService } from 'shared/lib/config';
import { validateRegistrationEmail, validateRegistrationPassword, isRegistrationEmailValid, isRegistrationPasswordValid } from '../../lib/registration-validation';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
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
    const [formData, setFormData] = useState<RegistrationFormData>({
        email: '',
        password: '',
        passwordRepeat: '',
        firstName: '',
        lastName: '',
        country: '',
        phone: ''
    });
    const [errors, setErrors] = useState<Partial<Record<keyof RegistrationFormData, string>>>({});
    const [touched, setTouched] = useState<Partial<Record<keyof RegistrationFormData, boolean>>>({});
    const [apiError, setApiError] = useState<string | null>(null);
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [countrySearchQuery, setCountrySearchQuery] = useState('');
    const [showCountrySuggestions, setShowCountrySuggestions] = useState(false);
    const [documentAgreements, setDocumentAgreements] = useState<Record<string, boolean>>({});

    const registerMutation = useRegister();
    const verifyEmailMutation = useVerifyEmail();
    const { data: countrySuggestions } = useCountriesSearchQuery(countrySearchQuery, countrySearchQuery.length > 0);
    const { data: documents } = useDocumentsQuery();

    useEffect(() => {
        const savedEmail = localStorage.get('lastEmail');
        if (savedEmail) {
            setFormData((prev) => ({ ...prev, email: savedEmail }));
        }
    }, []);

    const blockAccessConfig = configService.getBlockAccessByCountries();
    const blockReg = blockAccessConfig.blockReg || false;
    const blockAccess = blockAccessConfig.blockAccess || false;
    const blockedCountries = blockAccessConfig.countries || [];

    const filteredSuggestions = useMemo(() => {
        if (!countrySuggestions) {
            return [];
        }

        let filtered = countrySuggestions;

        if (blockReg && blockAccess) {
            filtered = countrySuggestions.filter((country) => !blockedCountries.includes(country.code));
        }

        return filtered.slice(0, MAX_COUNTRY_SUGGESTIONS).sort((a, b) => a.name.localeCompare(b.name));
    }, [countrySuggestions, blockReg, blockAccess, blockedCountries]);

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
            setFormData((prev) => ({
                ...prev,
                phone: phoneCode,
                country: selectedCountry.name
            }));
            setShowCountrySuggestions(false);
            setCountrySearchQuery('');
        }
    }, [selectedCountry]);

    const validateField = (field: keyof RegistrationFormData, value: string): string | null => {
        if (field === 'email') {
            if (!value.trim()) {
                return null;
            }
            const error = validateRegistrationEmail(value);

            return error ? t(error.key) : null;
        }

        if (field === 'password') {
            if (!value) {
                return null;
            }
            const error = validateRegistrationPassword(value);

            return error ? t(error.key) : null;
        }

        if (field === 'passwordRepeat') {
            if (!value) {
                return null;
            }
            if (value !== formData.password) {
                return t('auth.passwordsDoNotMatch');
            }

            return null;
        }

        if (field === 'firstName') {
            if (!value.trim()) {
                return t('auth.firstNameRequired');
            }

            return null;
        }

        if (field === 'lastName') {
            if (!value.trim()) {
                return t('auth.lastNameRequired');
            }

            return null;
        }

        return null;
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

        return hasRequiredFields && fieldsValid && documentsValid && countryValid;
    };

    const handleBlur = (field: keyof RegistrationFormData) => () => {
        setTouched((prev) => ({ ...prev, [field]: true }));
        const error = validateField(field, formData[field]);
        if (error) {
            setErrors((prev) => ({ ...prev, [field]: error }));
        }
    };

    const handleChange = (field: keyof RegistrationFormData) => (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { value } = e.target;
        setFormData((prev) => ({ ...prev, [field]: value }));
        setApiError(null);

        if (field === 'email') {
            localStorage.set('lastEmail', value);
        }

        if (field === 'country') {
            const previousCountryCode = selectedCountry?.code;
            setSelectedCountry(null);
            if (value.length >= MIN_SEARCH_QUERY_LENGTH) {
                setCountrySearchQuery(value);
                setShowCountrySuggestions(true);
            } else {
                setShowCountrySuggestions(false);
                setCountrySearchQuery('');
            }

            if (previousCountryCode && value !== selectedCountry?.name) {
                setFormData((prev) => {
                    const phoneWasFilled = prev.phone.trim().length > 0;

                    return {
                        ...prev,
                        phone: phoneWasFilled ? '' : prev.phone
                    };
                });
            }
        }

        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }

        if (touched[field]) {
            const error = validateField(field, value);
            if (error) {
                setErrors((prev) => ({ ...prev, [field]: error }));
            }
        }

        if (field === 'password' && touched.passwordRepeat && formData.passwordRepeat) {
            const passwordRepeatError = validateField('passwordRepeat', formData.passwordRepeat);
            if (passwordRepeatError) {
                setErrors((prev) => ({ ...prev, passwordRepeat: passwordRepeatError }));
            } else {
                setErrors((prev) => ({ ...prev, passwordRepeat: undefined }));
            }
        }
    };

    const handleCountrySelect = (country: Country) => {
        setSelectedCountry(country);
    };

    const handleDocumentToggle = (docId: string) => {
        setDocumentAgreements((prev) => ({
            ...prev,
            [docId]: !prev[docId]
        }));
    };

    const handleEmailBlur = async () => {
        setTouched((prev) => ({ ...prev, email: true }));
        const error = validateField('email', formData.email);
        if (error) {
            setErrors((prev) => ({ ...prev, email: error }));

            return;
        }

        if (isRegistrationEmailValid(formData.email)) {
            try {
                const response = await verifyEmailMutation.mutateAsync(formData.email);
                if (!response.available) {
                    setErrors((prev) => ({ ...prev, email: t('auth.emailTaken') }));
                }
            } catch {}
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setApiError(null);

        setTouched({
            email: true,
            password: true,
            passwordRepeat: true,
            firstName: true,
            lastName: true,
            country: true
        });

        const emailError = validateField('email', formData.email);
        const passwordError = validateField('password', formData.password);
        const passwordRepeatError = validateField('passwordRepeat', formData.passwordRepeat);
        const firstNameError = validateField('firstName', formData.firstName);
        const lastNameError = validateField('lastName', formData.lastName);

        if (emailError || passwordError || passwordRepeatError || firstNameError || lastNameError) {
            setErrors({
                email: emailError || undefined,
                password: passwordError || undefined,
                passwordRepeat: passwordRepeatError || undefined,
                firstName: firstNameError || undefined,
                lastName: lastNameError || undefined
            });

            return;
        }

        if (!isFormValid()) {
            return;
        }

        try {
            await registerMutation.mutateAsync({
                email: formData.email,
                password: formData.password,
                passwordRepeat: formData.passwordRepeat,
                name: formData.firstName,
                surname: formData.lastName,
                country: formData.country === 'Default' || !selectedCountry ? undefined : selectedCountry.code,
                phone: formData.phone || undefined
            });

            navigate('/email-verification', { state: { email: formData.email } });
        } catch (error) {
            const apiError = handleApiError(error);
            setApiError(apiError.message);
        }
    };

    return (
        <StyledForm onSubmit={handleSubmit}>
            <Input
                label={t('auth.email')}
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                onBlur={handleEmailBlur}
                error={errors.email}
                fullWidth
                autoComplete="email"
                autoCapitalize="none"
                maxLength={MAX_EMAIL_LENGTH}
            />

            <Input
                label={t('auth.password')}
                type="password"
                value={formData.password}
                onChange={handleChange('password')}
                onBlur={handleBlur('password')}
                error={errors.password}
                fullWidth
                autoComplete="new-password"
                showPasswordToggle
                maxLength={MAX_REGISTRATION_PASSWORD_LENGTH}
            />

            <Input
                label={t('auth.passwordRepeat')}
                type="password"
                value={formData.passwordRepeat}
                onChange={handleChange('passwordRepeat')}
                onBlur={handleBlur('passwordRepeat')}
                error={errors.passwordRepeat}
                fullWidth
                autoComplete="new-password"
                showPasswordToggle
                maxLength={MAX_REGISTRATION_PASSWORD_LENGTH}
            />

            <Input
                label={t('auth.firstName')}
                type="text"
                value={formData.firstName}
                onChange={handleChange('firstName')}
                onBlur={handleBlur('firstName')}
                error={errors.firstName}
                fullWidth
                autoComplete="given-name"
            />

            <Input
                label={t('auth.lastName')}
                type="text"
                value={formData.lastName}
                onChange={handleChange('lastName')}
                onBlur={handleBlur('lastName')}
                error={errors.lastName}
                fullWidth
                autoComplete="family-name"
            />

            {!blockReg && (
                <StyledCountryContainer>
                    <Input
                        label={t('auth.country')}
                        type="text"
                        value={formData.country}
                        onChange={handleChange('country')}
                        onBlur={() => {
                            setTimeout(() => {
                                if (!document.activeElement?.closest('.country-suggestions')) {
                                    setShowCountrySuggestions(false);
                                }
                            }, COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS);
                        }}
                        onFocus={() => {
                            if (formData.country.length > 0) {
                                setShowCountrySuggestions(true);
                            }
                        }}
                        error={errors.country}
                        fullWidth
                        autoComplete="country"
                        placeholder="Default"
                    />
                    {showCountrySuggestions && filteredSuggestions.length > 0 && (
                        <StyledSuggestions className="country-suggestions">
                            {filteredSuggestions.map((country) => (
                                <StyledSuggestionButton
                                    key={country.id}
                                    type="button"
                                    onMouseDown={(e) => {
                                        e.preventDefault();
                                        handleCountrySelect(country);
                                    }}
                                >
                                    {country.name}
                                </StyledSuggestionButton>
                            ))}
                        </StyledSuggestions>
                    )}
                </StyledCountryContainer>
            )}

            {!blockReg && (
                <Input
                    label={t('auth.phone')}
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange('phone')}
                    error={errors.phone}
                    fullWidth
                    autoComplete="tel"
                />
            )}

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

            {!!apiError && (
                <Alert severity="error">
                    {apiError}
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
                    disabled={registerMutation.isPending || !isFormValid()}
                >
                    {registerMutation.isPending ? t('auth.register') + '...' : t('auth.register')}
                </Button>
            </StyledButtonsContainer>
        </StyledForm>
    );
};
