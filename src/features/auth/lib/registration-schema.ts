import { z } from 'zod';

import {
    MIN_EMAIL_LENGTH_FOR_VALIDATION,
    MAX_EMAIL_LENGTH,
    MIN_REGISTRATION_PASSWORD_LENGTH,
    MAX_REGISTRATION_PASSWORD_LENGTH,
    EMAIL_REGEX,
    PASSWORD_UPPERCASE_REGEX,
    PASSWORD_LOWERCASE_REGEX,
    PASSWORD_DIGIT_REGEX,
    PASSWORD_FORBIDDEN_CHARS_REGEX
} from '../constants';

export const createRegistrationSchema = (t: (key: string) => string) =>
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
                (value) => value.length <= MAX_EMAIL_LENGTH,
                { message: t('auth.invalidEmail') }
            ),
        password: z
            .string()
            .min(1, t('auth.passwordPlaceholder'))
            .refine(
                (value) => value.length >= MIN_REGISTRATION_PASSWORD_LENGTH,
                { message: t('auth.passwordRequirements') }
            )
            .refine(
                (value) => value.length <= MAX_REGISTRATION_PASSWORD_LENGTH,
                { message: t('auth.passwordMaxLength') }
            )
            .refine(
                (value) => PASSWORD_UPPERCASE_REGEX.test(value),
                { message: t('auth.passwordRequirements') }
            )
            .refine(
                (value) => PASSWORD_LOWERCASE_REGEX.test(value),
                { message: t('auth.passwordRequirements') }
            )
            .refine(
                (value) => PASSWORD_DIGIT_REGEX.test(value),
                { message: t('auth.passwordRequirements') }
            )
            .refine(
                (value) => !PASSWORD_FORBIDDEN_CHARS_REGEX.test(value),
                { message: t('auth.passwordRequirements') }
            ),
        passwordRepeat: z
            .string()
            .min(1, t('auth.passwordPlaceholder')),
        firstName: z
            .string()
            .min(1, t('auth.firstNameRequired')),
        lastName: z
            .string()
            .min(1, t('auth.lastNameRequired')),
        country: z
            .string(),
        phone: z
            .string()
    }).refine(
        (data) => data.password === data.passwordRepeat,
        {
            message: t('auth.passwordsDoNotMatch'),
            path: ['passwordRepeat']
        }
    );
