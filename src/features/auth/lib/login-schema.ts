import { z } from 'zod';
import {
    MIN_EMAIL_LENGTH,
    MIN_EMAIL_LENGTH_FOR_VALIDATION,
    MAX_EMAIL_LENGTH,
    MIN_PASSWORD_LENGTH,
    MAX_PASSWORD_LENGTH,
    EMAIL_REGEX
} from '../constants';

export const createLoginSchema = (t: (key: string) => string) =>
    z.object({
        email: z
            .string()
            .min(1, t('auth.emailPlaceholder'))
            .refine(
                (value) => value.includes('@'),
                { message: t('auth.emailMustContainAt') }
            )
            .refine(
                (value) => value.length > MIN_EMAIL_LENGTH_FOR_VALIDATION,
                { message: t('auth.invalidEmail') }
            )
            .refine(
                (value) => EMAIL_REGEX.test(value),
                { message: t('auth.invalidEmail') }
            )
            .refine(
                (value) => value.length >= MIN_EMAIL_LENGTH && value.length <= MAX_EMAIL_LENGTH,
                { message: t('auth.invalidEmail') }
            ),
        password: z
            .string()
            .min(1, t('auth.passwordPlaceholder'))
            .refine(
                (value) => value.length >= MIN_PASSWORD_LENGTH,
                { message: t('auth.passwordMinLength') }
            )
            .refine(
                (value) => value.length <= MAX_PASSWORD_LENGTH,
                { message: t('auth.passwordMaxLength') }
            )
    });
