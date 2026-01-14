import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Alert } from '@mui/material';
import {
    MAX_EMAIL_LENGTH,
    MIN_RECOVERY_EMAIL_LENGTH,
    EMAIL_REGEX
} from '../../constants';
import { Button } from 'shared/ui';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { usePasswordRecovery } from '../../api/use-password-recovery';
import { useTranslation } from 'shared/lib/i18n';
import { isRecoveryEmailValid } from '../../lib/validation';
import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { StyledForm, StyledButtonsContainer } from './styled';

interface PasswordRecoveryFormData {
    email: string;
}

export const PasswordRecoveryForm = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const recoveryMutation = usePasswordRecovery();
    const { isPending } = recoveryMutation;

    const {
        control,
        handleSubmit,
        setError,
        trigger,
        watch,
        formState: { errors }
    } = useForm<PasswordRecoveryFormData>({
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
            const validationResult = setServerValidationErrors(err, setError);

            if (validationResult.hasFieldErrors) {
                await trigger();
            } else {
                const apiError = handleApiError(err);
                const errorMessage = validationResult.description || apiError.message;
                const errorMessageLower = errorMessage.toLowerCase();

                if (
                    errorMessageLower.includes('user does not exist')
                    || errorMessageLower.includes('не найден')
                ) {
                    setError('root', {
                        type: 'manual',
                        message: t('auth.emailNotFound')
                    });
                } else {
                    setError('root', {
                        type: 'manual',
                        message: errorMessage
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
                rules={{
                    required: t('auth.emailPlaceholder'),
                    validate: {
                        hasAt: (value) => value.includes('@') || t('auth.emailMustContainAt'),
                        minLength: (value) => value.length > MIN_RECOVERY_EMAIL_LENGTH || t('auth.invalidEmail'),
                        emailRegex: (value) => EMAIL_REGEX.test(value) || t('auth.invalidEmail'),
                        maxLength: (value) => value.length <= MAX_EMAIL_LENGTH || t('auth.invalidEmail')
                    }
                }}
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
                    disabled={isPending || !isFormValid || emailNotFound}
                >
                    {isPending ? t('auth.sendRecoveryCode') + '...' : t('auth.sendRecoveryCode')}
                </Button>
            </StyledButtonsContainer>
        </StyledForm>
    );
};
