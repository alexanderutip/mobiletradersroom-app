import { z } from 'zod';

import {
    MIN_REGISTRATION_PASSWORD_LENGTH,
    MAX_REGISTRATION_PASSWORD_LENGTH
} from '../constants';

export const createRecoveryCodeSchema = () =>
    z.object({
        code: z
            .string()
            .transform((val) => val.trim())
            .pipe(z.string().min(1, 'auth.enterRecoveryCode')),
        newPassword: z
            .string()
            .min(1, 'auth.passwordPlaceholder')
            .refine(
                (value) => value.length >= MIN_REGISTRATION_PASSWORD_LENGTH,
                { message: 'auth.passwordMinLength' }
            )
            .refine(
                (value) => value.length <= MAX_REGISTRATION_PASSWORD_LENGTH,
                { message: 'auth.passwordMaxLength' }
            ),
        passwordRepeat: z
            .string()
            .min(1, 'auth.passwordPlaceholder')
    }).refine(
        (data) => data.newPassword === data.passwordRepeat,
        {
            message: 'auth.passwordsDoNotMatch',
            path: ['passwordRepeat']
        }
    );
