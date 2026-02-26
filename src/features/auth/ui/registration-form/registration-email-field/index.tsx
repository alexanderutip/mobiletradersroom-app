import { Controller, type Control, type UseFormSetError } from 'react-hook-form';

import { useTranslation } from 'shared/lib/i18n';
import { localStorage } from 'shared/lib/storage';
import { Input } from 'shared/ui';

import { useVerifyEmail } from '../../../api/use-verify-email';
import { MAX_EMAIL_LENGTH } from '../../../constants';
import { isRegistrationEmailValid } from '../../../lib/registration-validation';

import type { RegistrationFormData } from '../types';

export interface RegistrationEmailFieldProps {
    control: Control<RegistrationFormData>;
    setError: UseFormSetError<RegistrationFormData>;
}

export const RegistrationEmailField = ({ control, setError }: RegistrationEmailFieldProps) => {
    const { t } = useTranslation();
    const verifyEmailMutation = useVerifyEmail();

    const handleEmailBlur = async (email: string) => {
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

    return (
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
                            handleEmailBlur(field.value);
                        }}
                    />
                );
            }}
        />
    );
};
