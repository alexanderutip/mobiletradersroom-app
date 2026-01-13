import {
    MIN_EMAIL_LENGTH_FOR_VALIDATION,
    MIN_PASSWORD_LENGTH,
    MAX_PASSWORD_LENGTH,
    MIN_RECOVERY_EMAIL_LENGTH,
    EMAIL_REGEX
} from '../constants';
import type { ValidationError } from './types';

export const validateEmail = (email: string): ValidationError | null => {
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

export const validatePassword = (password: string, minLength: number = MIN_PASSWORD_LENGTH): ValidationError | null => {
    if (!password) {
        return null;
    }

    if (password.length < minLength) {
        return { key: 'auth.passwordMinLength' };
    }

    if (password.length > MAX_PASSWORD_LENGTH) {
        return { key: 'auth.passwordMaxLength' };
    }

    return null;
};

export const isEmailValid = (email: string): boolean =>
    email.includes('@')
    && email.length > MIN_EMAIL_LENGTH_FOR_VALIDATION
    && EMAIL_REGEX.test(email);

export const isPasswordValid = (password: string, minLength: number = MIN_PASSWORD_LENGTH): boolean =>
    password.length >= minLength && password.length <= MAX_PASSWORD_LENGTH;

export const isRecoveryEmailValid = (email: string): boolean => {
    const hasAtSymbol = email.includes('@');
    const hasValidChars = EMAIL_REGEX.test(email);
    const isLongEnough = email.length > MIN_RECOVERY_EMAIL_LENGTH;

    return hasAtSymbol && hasValidChars && isLongEnough;
};
