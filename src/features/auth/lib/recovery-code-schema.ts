import { z } from 'zod';

import {
    MIN_REGISTRATION_PASSWORD_LENGTH,
    MAX_REGISTRATION_PASSWORD_LENGTH,
    AUTH_VALIDATION_KEYS
} from '../constants';

export const createRecoveryCodeSchema = () =>
    z.object({
        code: z
            .string()
            .transform((val) => val.trim())
            .pipe(z.string().min(1, AUTH_VALIDATION_KEYS.enterRecoveryCode)),
        newPassword: z
            .string()
            .min(1, AUTH_VALIDATION_KEYS.passwordPlaceholder)
            .refine(
                (value) => value.length >= MIN_REGISTRATION_PASSWORD_LENGTH,
                { message: AUTH_VALIDATION_KEYS.passwordMinLength }
            )
            .refine(
                (value) => value.length <= MAX_REGISTRATION_PASSWORD_LENGTH,
                { message: AUTH_VALIDATION_KEYS.passwordMaxLength }
            ),
        passwordRepeat: z
            .string()
            .min(1, AUTH_VALIDATION_KEYS.passwordPlaceholder)
    }).refine(
        (data) => data.newPassword === data.passwordRepeat,
        {
            message: AUTH_VALIDATION_KEYS.passwordsDoNotMatch,
            path: ['passwordRepeat']
        }
    );
