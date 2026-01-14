import { Alert } from '@mui/material';
import { AxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import { useNavigate, useLocation } from 'react-router-dom';

import { handleApiError } from 'shared/lib/error-handler/api-error-handler';
import { ControlledInput, setServerValidationErrors } from 'shared/lib/forms';
import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui';

import { useVerifyEmailCode } from '../../api/use-verify-email-code';
import { useAuthStore } from '../../model/auth-store';

import type { EmailVerificationFormData, LocationState } from './types';

import { StyledContainer, StyledForm, StyledButtonsContainer } from './styled';

export const EmailVerificationForm = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();

    const locationState: LocationState | null = location.state && typeof location.state === 'object' && location.state !== null
        ? location.state
        : null;

    const email = locationState?.email || '';

    const verifyMutation = useVerifyEmailCode();
    const { isPending } = verifyMutation;
    const setAuth = useAuthStore((state) => state.setAuth);

    const {
        control,
        handleSubmit,
        setError,
        trigger,
        formState: { errors, isValid }
    } = useForm<EmailVerificationFormData>({
        defaultValues: {
            code: ''
        },
        mode: 'onBlur'
    });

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
                code: data.code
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
            <Alert severity="info">
                {t('auth.activateAccount')}
            </Alert>

            <StyledForm onSubmit={handleSubmit(onSubmit)}>
                <ControlledInput
                    name="code"
                    control={control}
                    rules={{
                        required: t('auth.enterCode'),
                        setValueAs: (value: string) => value?.trim()
                    }}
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
                        disabled={isPending || !isValid}
                    >
                        {isPending ? 'Подтверждение...' : 'Подтвердить'}
                    </Button>
                </StyledButtonsContainer>
            </StyledForm>
        </StyledContainer>
    );
};
