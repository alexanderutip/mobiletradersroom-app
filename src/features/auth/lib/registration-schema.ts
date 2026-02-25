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

import { registrationCountryValidation } from './registration-country-validation';

export const createRegistrationSchema = () =>
    z.object({
        email: z
            .string()
            .min(1, 'auth.emailPlaceholder')
            .refine(
                (value) => value.includes('@'),
                { message: 'auth.emailMustContainAt' }
            )
            .refine(
                (value) => value.length > MIN_EMAIL_LENGTH_FOR_VALIDATION,
                { message: 'auth.invalidEmail' }
            )
            .refine(
                (value) => EMAIL_REGEX.test(value),
                { message: 'auth.invalidEmail' }
            )
            .refine(
                (value) => value.length <= MAX_EMAIL_LENGTH,
                { message: 'auth.invalidEmail' }
            ),
        password: z
            .string()
            .min(1, 'auth.passwordPlaceholder')
            .refine(
                (value) => value.length >= MIN_REGISTRATION_PASSWORD_LENGTH,
                { message: 'auth.passwordRequirements' }
            )
            .refine(
                (value) => value.length <= MAX_REGISTRATION_PASSWORD_LENGTH,
                { message: 'auth.passwordMaxLength' }
            )
            .refine(
                (value) => PASSWORD_UPPERCASE_REGEX.test(value),
                { message: 'auth.passwordRequirements' }
            )
            .refine(
                (value) => PASSWORD_LOWERCASE_REGEX.test(value),
                { message: 'auth.passwordRequirements' }
            )
            .refine(
                (value) => PASSWORD_DIGIT_REGEX.test(value),
                { message: 'auth.passwordRequirements' }
            )
            .refine(
                (value) => !PASSWORD_FORBIDDEN_CHARS_REGEX.test(value),
                { message: 'auth.passwordRequirements' }
            ),
        name: z
            .string()
            .min(1, 'auth.firstNameRequired'),
        surname: z
            .string()
            .min(1, 'auth.lastNameRequired'),
        country: z
            .string()
            .refine(
                (value) => {
                    if (!registrationCountryValidation.getShouldValidateOnBlur()) {
                        return true;
                    }

                    return registrationCountryValidation.validateCountryValue(value);
                },
                { message: 'auth.chooseCountryFromList' }
            ),
        phone: z
            .string()
    });
