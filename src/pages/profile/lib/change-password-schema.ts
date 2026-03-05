import { z } from 'zod';

import {
    MIN_REGISTRATION_PASSWORD_LENGTH,
    MAX_REGISTRATION_PASSWORD_LENGTH,
    PASSWORD_UPPERCASE_REGEX,
    PASSWORD_LOWERCASE_REGEX,
    PASSWORD_DIGIT_REGEX,
    PASSWORD_FORBIDDEN_CHARS_REGEX
} from 'features/auth/constants/validation';

const newPasswordRefine = (value: string) =>
    value.length >= MIN_REGISTRATION_PASSWORD_LENGTH
    && value.length <= MAX_REGISTRATION_PASSWORD_LENGTH
    && PASSWORD_UPPERCASE_REGEX.test(value)
    && PASSWORD_LOWERCASE_REGEX.test(value)
    && PASSWORD_DIGIT_REGEX.test(value)
    && !PASSWORD_FORBIDDEN_CHARS_REGEX.test(value);

export const changePasswordSchema = z
    .object({
        currentPassword: z.string().min(1, 'profile.currentPasswordRequired'),
        newPassword: z
            .string()
            .min(1, 'profile.newPasswordRequired')
            .max(MAX_REGISTRATION_PASSWORD_LENGTH, 'profile.newPasswordMaxLength')
            .refine(newPasswordRefine, 'profile.passwordRequirements'),
        repeatPassword: z
            .string()
            .min(1, 'profile.repeatPasswordRequired')
            .max(MAX_REGISTRATION_PASSWORD_LENGTH, 'profile.repeatPasswordMaxLength')
            .refine(newPasswordRefine, 'profile.passwordRequirements')
    })
    .refine((data) => data.newPassword === data.repeatPassword, {
        message: 'profile.passwordsDoNotMatch',
        path: ['repeatPassword']
    });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
