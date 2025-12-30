import {
    MIN_EMAIL_LENGTH_FOR_VALIDATION,
    MIN_PASSWORD_LENGTH,
    MAX_PASSWORD_LENGTH
} from '../constants';

export type ValidationErrorKey =
    | 'auth.emailMustContainAt'
    | 'auth.invalidEmail'
    | 'auth.passwordMinLength'
    | 'auth.passwordMaxLength'
    | 'auth.passwordRequirements';

export interface ValidationError {
    key: ValidationErrorKey;
    params?: Record<string, string | number>;
}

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

    const emailRegex = /^[a-zA-Z0-9@._-]+$/;
    if (!emailRegex.test(email)) {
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
    && /^[a-zA-Z0-9@._-]+$/.test(email);

export const isPasswordValid = (password: string, minLength: number = MIN_PASSWORD_LENGTH): boolean =>
    password.length >= minLength && password.length <= MAX_PASSWORD_LENGTH;

export const isRecoveryEmailValid = (email: string): boolean => {
    // Проверка: цифры и(или) латинские буквы, присутствует знак @, длина > 2
    const hasAtSymbol = email.includes('@');
    const hasValidChars = /^[a-zA-Z0-9@._-]+$/.test(email);
    const isLongEnough = email.length > 2;

    return hasAtSymbol && hasValidChars && isLongEnough;
};