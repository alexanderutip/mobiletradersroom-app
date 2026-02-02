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
    PASSWORD_FORBIDDEN_CHARS_REGEX,
    AUTH_VALIDATION_KEYS
} from '../constants';

export const createRegistrationSchema = () =>
    z.object({
        email: z
            .string()
            .min(1, AUTH_VALIDATION_KEYS.emailPlaceholder)
            .refine(
                (value) => value.includes('@'),
                { message: AUTH_VALIDATION_KEYS.emailMustContainAt }
            )
            .refine(
                (value) => value.length > MIN_EMAIL_LENGTH_FOR_VALIDATION,
                { message: AUTH_VALIDATION_KEYS.invalidEmail }
            )
            .refine(
                (value) => EMAIL_REGEX.test(value),
                { message: AUTH_VALIDATION_KEYS.invalidEmail }
            )
            .refine(
                (value) => value.length <= MAX_EMAIL_LENGTH,
                { message: AUTH_VALIDATION_KEYS.invalidEmail }
            ),
        password: z
            .string()
            .min(1, AUTH_VALIDATION_KEYS.passwordPlaceholder)
            .refine(
                (value) => value.length >= MIN_REGISTRATION_PASSWORD_LENGTH,
                { message: AUTH_VALIDATION_KEYS.passwordRequirements }
            )
            .refine(
                (value) => value.length <= MAX_REGISTRATION_PASSWORD_LENGTH,
                { message: AUTH_VALIDATION_KEYS.passwordMaxLength }
            )
            .refine(
                (value) => PASSWORD_UPPERCASE_REGEX.test(value),
                { message: AUTH_VALIDATION_KEYS.passwordRequirements }
            )
            .refine(
                (value) => PASSWORD_LOWERCASE_REGEX.test(value),
                { message: AUTH_VALIDATION_KEYS.passwordRequirements }
            )
            .refine(
                (value) => PASSWORD_DIGIT_REGEX.test(value),
                { message: AUTH_VALIDATION_KEYS.passwordRequirements }
            )
            .refine(
                (value) => !PASSWORD_FORBIDDEN_CHARS_REGEX.test(value),
                { message: AUTH_VALIDATION_KEYS.passwordRequirements }
            ),
        firstName: z
            .string()
            .min(1, AUTH_VALIDATION_KEYS.firstNameRequired),
        lastName: z
            .string()
            .min(1, AUTH_VALIDATION_KEYS.lastNameRequired),
        country: z
            .string(),
        phone: z
            .string()
    });
