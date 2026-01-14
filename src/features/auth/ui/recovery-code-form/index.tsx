import { zodResolver } from '@hookform/resolvers/zod';
import { Alert } from '@mui/material';
import { AxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';

import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui';

import { useVerifyRecoveryCode } from '../../api/use-verify-recovery-code';
import { MAX_REGISTRATION_PASSWORD_LENGTH } from '../../constants';
import { createRecoveryCodeSchema } from '../../lib/recovery-code-schema';
import { useAuthStore } from '../../model/auth-store';

import type { RecoveryCodeFormData, LocationState } from './types';

import { StyledContainer, StyledForm, StyledButtonsContainer } from './styled';

export const RecoveryCodeForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();

    const locationState: LocationState | null = location.state && typeof location.state === 'object' && location.state !== null
        ? location.state
        : null;

    const email = locationState?.email || '';

    const verifyMutation = useVerifyRecoveryCode();
    const { isPending } = verifyMutation;
    const setAuth = useAuthStore((state) => state.setAuth);

    const {
        control,
        handleSubmit,
        setError,
        trigger,
        formState: { errors, isValid }
    } = useForm<RecoveryCodeFormData>({
        resolver: zodResolver(createRecoveryCodeSchema(t)),
        defaultValues: {
            code: '',
            newPassword: '',
            passwordRepeat: ''
        },
        mode: 'onBlur'
    });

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
                activationKey: data.code,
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
                const apiError = err instanceof Error || err instanceof AxiosError
                    ? handleApiError(err)
                    : handleApiError(new Error('Unknown error'));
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
                        disabled={isPending || !isValid}
                    >
                        {isPending ? t('auth.confirm') + '...' : t('auth.confirm')}
                    </Button>
                </StyledButtonsContainer>
            </StyledForm>
        </StyledContainer>
    );
};
