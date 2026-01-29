import { Alert } from '@mui/material';
import { AxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui';

import { usePasswordRecovery } from '../../api/use-password-recovery';
import {
    MAX_EMAIL_LENGTH,
    MIN_RECOVERY_EMAIL_LENGTH,
    EMAIL_REGEX
} from '../../constants';

import type { PasswordRecoveryFormData } from './types';

import { StyledForm, StyledButtonsContainer } from './styled';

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
        formState: { errors, isValid }
    } = useForm<PasswordRecoveryFormData>({
        defaultValues: {
            email: ''
        },
        mode: 'onChange'
    });

    const emailNotFound = errors.root?.message === t('auth.emailNotFound');

    const submitForm = async (data: PasswordRecoveryFormData) => {
        try {
            await recoveryMutation.mutateAsync({ email: data.email });
            navigate('/recovery-code', { state: { email: data.email } });
        } catch (err) {
            if (!(err instanceof Error) && !(err instanceof AxiosError)) {
                return;
            }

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
        <StyledForm onSubmit={handleSubmit(submitForm)}>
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
                showClearButton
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
                    {t('common.back')}
                </Button>
                <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    disabled={isPending || !isValid || emailNotFound}
                >
                    {isPending ? t('auth.sendRecoveryCode') + '...' : t('auth.sendRecoveryCode')}
                </Button>
            </StyledButtonsContainer>
        </StyledForm>
    );
};
