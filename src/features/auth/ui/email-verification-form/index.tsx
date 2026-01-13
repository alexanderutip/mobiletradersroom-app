import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert } from '@mui/material';
import { Button } from 'shared/ui';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { useVerifyEmailCode } from '../../api/use-verify-email-code';
import { useAuthStore } from '../../model/auth-store';
import { useTranslation } from 'shared/lib/i18n';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { createEmailVerificationSchema } from '../../lib/email-verification-schema';
import { StyledContainer, StyledForm, StyledButtonsContainer } from './styled';

interface EmailVerificationFormData {
    code: string;
}

export const EmailVerificationForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();
    const email = (location.state as { email?: string })?.email || '';

    const verifyMutation = useVerifyEmailCode();
    const setAuth = useAuthStore((state) => state.setAuth);

    const {
        control,
        handleSubmit,
        setError,
        trigger,
        watch,
        formState: { isSubmitting, errors }
    } = useForm<EmailVerificationFormData>({
        resolver: zodResolver(createEmailVerificationSchema(t)),
        defaultValues: {
            code: ''
        },
        mode: 'onBlur'
    });

    const code = watch('code');
    const isFormValid = Boolean(code?.trim());

    const onSubmit = async (data: EmailVerificationFormData) => {
        if (!email) {
            setError('root', {
                type: 'manual',
                message: 'Email не найден'
            });

            return;
        }

        try {
            const response = await verifyMutation.mutateAsync({
                email,
                code: data.code.trim()
            });
            setAuth(response.user, {
                result: 'success',
                token: response.token,
                tokenExpire: response.tokenExpire,
                userId: response.userId
            });
            navigate('/', { replace: true });
        } catch (err) {
            const validationResult = setServerValidationErrors(err, setError);

            if (validationResult.hasFieldErrors) {
                await trigger();
            } else {
                // Если нет ошибок полей, показываем общую ошибку
                const errorMessage = validationResult.description || handleApiError(err).message;
                setError('root', {
                    type: 'manual',
                    message: errorMessage
                });
            }
        }
    };

    return (
        <StyledContainer>
            <Alert severity="info">
                {t('auth.activateAccount')}
            </Alert>

            <StyledForm onSubmit={handleSubmit(onSubmit)}>
                <ControlledInput
                    name="code"
                    control={control}
                    label={t('auth.verificationCode')}
                    type="text"
                    fullWidth
                    autoComplete="one-time-code"
                    autoFocus
                    placeholder="Введите код"
                />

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
                        disabled={isSubmitting || !isFormValid}
                    >
                        {isSubmitting ? 'Подтверждение...' : 'Подтвердить'}
                    </Button>
                </StyledButtonsContainer>
            </StyledForm>
        </StyledContainer>
    );
};
