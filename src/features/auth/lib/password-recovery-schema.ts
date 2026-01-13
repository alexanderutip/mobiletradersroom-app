import { z } from 'zod';
import {
    MIN_RECOVERY_EMAIL_LENGTH,
    MAX_EMAIL_LENGTH,
    EMAIL_REGEX
} from '../constants';

export const createPasswordRecoverySchema = (t: (key: string) => string) =>
    z.object({
        email: z
            .string()
            .min(1, t('auth.emailPlaceholder'))
            .refine(
                (value) => value.includes('@'),
                { message: t('auth.emailMustContainAt') }
            )
            .refine(
                (value) => value.length > MIN_RECOVERY_EMAIL_LENGTH,
                { message: t('auth.invalidEmail') }
            )
            .refine(
                (value) => EMAIL_REGEX.test(value),
                { message: t('auth.invalidEmail') }
            )
            .refine(
                (value) => value.length <= MAX_EMAIL_LENGTH,
                { message: t('auth.invalidEmail') }
            )
    });
