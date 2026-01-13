import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Alert } from '@mui/material';
import { MAX_EMAIL_LENGTH } from '../../constants';
import { Button } from 'shared/ui';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { usePasswordRecovery } from '../../api/use-password-recovery';
import { useTranslation } from 'shared/lib/i18n';
import { isRecoveryEmailValid } from '../../lib/validation';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { createPasswordRecoverySchema } from '../../lib/password-recovery-schema';
import { StyledForm, StyledButtonsContainer } from './styled';

interface PasswordRecoveryFormData {
    email: string;
}

export const PasswordRecoveryForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const recoveryMutation = usePasswordRecovery();

    const {
        control,
        handleSubmit,
        setError,
        trigger,
        watch,
        formState: { isSubmitting, errors }
    } = useForm<PasswordRecoveryFormData>({
        resolver: zodResolver(createPasswordRecoverySchema(t)),
        defaultValues: {
            email: ''
        },
        mode: 'onBlur'
    });

    const email = watch('email');
    const isFormValid = isRecoveryEmailValid(email);
    const emailNotFound = errors.root?.message === t('auth.emailNotFound');

    const onSubmit = async (data: PasswordRecoveryFormData) => {
        if (!isRecoveryEmailValid(data.email)) {
            setError('email', {
                type: 'manual',
                message: t('auth.invalidEmail')
            });

            return;
        }

        try {
            await recoveryMutation.mutateAsync({ email: data.email });
            navigate('/recovery-code', { state: { email: data.email } });
        } catch (err) {
            const hasFieldErrors = setServerValidationErrors(err, setError);

            if (hasFieldErrors) {
                await trigger();
            } else {
                const apiError = handleApiError(err);
                const errorMessage = apiError.message.toLowerCase();
                const errorDescription = (err as Error & { response?: { data?: { description?: string } } })?.response?.data?.description?.toLowerCase() || '';

                if (
                    errorMessage.includes('user does not exist')
                    || errorMessage.includes('не найден')
                    || errorDescription.includes('user does not exist')
                ) {
                    setError('root', {
                        type: 'manual',
                        message: t('auth.emailNotFound')
                    });
                } else {
                    setError('root', {
                        type: 'manual',
                        message: apiError.message
                    });
                }
            }
        }
    };

    return (
        <StyledForm onSubmit={handleSubmit(onSubmit)}>
            <ControlledInput
                name="email"
                control={control}
                label={t('auth.email')}
                type="email"
                fullWidth
                autoComplete="email"
                autoCapitalize="none"
                maxLength={MAX_EMAIL_LENGTH}
            />

            {emailNotFound && (
                <Alert severity="error">
                    {t('auth.emailNotFound')}
                </Alert>
            )}

            {errors.root !== undefined && !emailNotFound && (
                <Alert severity="error">
                    {errors.root.message}
                </Alert>
            )}

            <StyledButtonsContainer>
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate('/login')}
                >
                    {t('auth.back')}
                </Button>
                <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    disabled={isSubmitting || !isFormValid || emailNotFound}
                >
                    {isSubmitting ? t('auth.sendRecoveryCode') + '...' : t('auth.sendRecoveryCode')}
                </Button>
            </StyledButtonsContainer>
        </StyledForm>
    );
};
