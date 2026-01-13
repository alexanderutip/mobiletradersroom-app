import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert } from '@mui/material';
import { MAX_REGISTRATION_PASSWORD_LENGTH } from '../../constants';
import { Button } from 'shared/ui';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { useVerifyRecoveryCode } from '../../api/use-verify-recovery-code';
import { useAuthStore } from '../../model/auth-store';
import { useTranslation } from 'shared/lib/i18n';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { createRecoveryCodeSchema } from '../../lib/recovery-code-schema';
import { StyledContainer, StyledForm, StyledButtonsContainer } from './styled';

interface RecoveryCodeFormData {
    code: string;
    newPassword: string;
    passwordRepeat: string;
}

export const RecoveryCodeForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();
    const email = (location.state as { email?: string })?.email || '';

    const verifyMutation = useVerifyRecoveryCode();
    const setAuth = useAuthStore((state) => state.setAuth);

    const {
        control,
        handleSubmit,
        setError,
        trigger,
        watch,
        formState: { isSubmitting, errors }
    } = useForm<RecoveryCodeFormData>({
        resolver: zodResolver(createRecoveryCodeSchema(t)),
        defaultValues: {
            code: '',
            newPassword: '',
            passwordRepeat: ''
        },
        mode: 'onBlur'
    });

    const code = watch('code');
    const newPassword = watch('newPassword');
    const passwordRepeat = watch('passwordRepeat');
    const isFormValid = Boolean(code?.trim() && newPassword && passwordRepeat);

    const onSubmit = async (data: RecoveryCodeFormData) => {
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
                activationKey: data.code.trim(),
                newPassword: data.newPassword,
                passwordRepeat: data.passwordRepeat
            });

            if (response.token && response.userId) {
                setAuth({
                    id: String(response.userId),
                    email: response.userEmail || email,
                    isEmailVerified: true
                }, {
                    result: 'success',
                    token: response.token,
                    tokenExpire: '',
                    userId: response.userId
                });
                navigate('/', { replace: true });
            } else {
                navigate('/login', { replace: true });
            }
        } catch (err) {
            const validationResult = setServerValidationErrors(err, setError);

            if (validationResult.hasFieldErrors) {
                await trigger();
            } else {
                // Если нет ошибок полей, показываем только общую ошибку под формой
                const apiError = handleApiError(err);
                const errorMessage = validationResult.description || apiError.message;

                setError('root', {
                    type: 'manual',
                    message: errorMessage
                });
            }
        }
    };

    return (
        <StyledContainer>
            <StyledForm onSubmit={handleSubmit(onSubmit)}>
                <ControlledInput
                    name="code"
                    control={control}
                    label={t('auth.recoveryCode')}
                    type="text"
                    fullWidth
                    autoComplete="one-time-code"
                    autoFocus
                    placeholder={t('auth.enterRecoveryCode')}
                />

                <ControlledInput
                    name="newPassword"
                    control={control}
                    label={t('auth.newPassword')}
                    type="password"
                    fullWidth
                    autoComplete="new-password"
                    showPasswordToggle
                    maxLength={MAX_REGISTRATION_PASSWORD_LENGTH}
                />

                <ControlledInput
                    name="passwordRepeat"
                    control={control}
                    label={t('auth.confirmPassword')}
                    type="password"
                    fullWidth
                    autoComplete="new-password"
                    showPasswordToggle
                    maxLength={MAX_REGISTRATION_PASSWORD_LENGTH}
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
                        {isSubmitting ? t('auth.confirm') + '...' : t('auth.confirm')}
                    </Button>
                </StyledButtonsContainer>
            </StyledForm>
        </StyledContainer>
    );
};
