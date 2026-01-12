import {
    MIN_EMAIL_LENGTH_FOR_VALIDATION,
    MIN_REGISTRATION_PASSWORD_LENGTH,
    MAX_REGISTRATION_PASSWORD_LENGTH,
    EMAIL_REGEX,
    PASSWORD_UPPERCASE_REGEX,
    PASSWORD_LOWERCASE_REGEX,
    PASSWORD_DIGIT_REGEX,
    PASSWORD_FORBIDDEN_CHARS_REGEX
} from '../constants';
import type { ValidationError } from './types';

export const validateRegistrationEmail = (email: string): ValidationError | null => {
    if (!email.trim()) {
        return null;
    }

    if (!email.includes('@')) {
        return { key: 'auth.emailMustContainAt' };
    }

    if (email.length <= MIN_EMAIL_LENGTH_FOR_VALIDATION) {
        return { key: 'auth.invalidEmail' };
    }

    if (!EMAIL_REGEX.test(email)) {
        return { key: 'auth.invalidEmail' };
    }

    return null;
};

export const validateRegistrationPassword = (password: string): ValidationError | null => {
    if (!password) {
        return null;
    }

    if (password.length < MIN_REGISTRATION_PASSWORD_LENGTH) {
        return { key: 'auth.passwordRequirements' };
    }

    if (password.length > MAX_REGISTRATION_PASSWORD_LENGTH) {
        return { key: 'auth.passwordMaxLength' };
    }

    if (!PASSWORD_UPPERCASE_REGEX.test(password)) {
        return { key: 'auth.passwordRequirements' };
    }

    if (!PASSWORD_LOWERCASE_REGEX.test(password)) {
        return { key: 'auth.passwordRequirements' };
    }

    if (!PASSWORD_DIGIT_REGEX.test(password)) {
        return { key: 'auth.passwordRequirements' };
    }

    if (PASSWORD_FORBIDDEN_CHARS_REGEX.test(password)) {
        return { key: 'auth.passwordRequirements' };
    }

    return null;
};

export const validateName = (name: string): string | null => {
    if (!name.trim()) {
        return null;
    }

    return null;
};

export const isRegistrationEmailValid = (email: string): boolean => email.includes('@') && email.length > MIN_EMAIL_LENGTH_FOR_VALIDATION && EMAIL_REGEX.test(email);

export const isRegistrationPasswordValid = (password: string): boolean => {
    if (password.length < MIN_REGISTRATION_PASSWORD_LENGTH || password.length > MAX_REGISTRATION_PASSWORD_LENGTH) {
        return false;
    }

    return /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password) && !/[&?'"<>]/.test(password);
};
