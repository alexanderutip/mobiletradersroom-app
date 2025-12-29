import {
    MIN_EMAIL_LENGTH_FOR_VALIDATION,
    MIN_REGISTRATION_PASSWORD_LENGTH,
    MAX_REGISTRATION_PASSWORD_LENGTH
} from '../constants';
import type { ValidationError } from './validation';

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

    const emailRegex = /^[a-zA-Z0-9@._-]+$/;
    if (!emailRegex.test(email)) {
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

    if (!/[A-Z]/.test(password)) {
        return { key: 'auth.passwordRequirements' };
    }

    if (!/[a-z]/.test(password)) {
        return { key: 'auth.passwordRequirements' };
    }

    if (!/[0-9]/.test(password)) {
        return { key: 'auth.passwordRequirements' };
    }

    if (/[&?'"<>]/.test(password)) {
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

export const isRegistrationEmailValid = (email: string): boolean => email.includes('@') && email.length > MIN_EMAIL_LENGTH_FOR_VALIDATION && /^[a-zA-Z0-9@._-]+$/.test(email);

export const isRegistrationPasswordValid = (password: string): boolean => {
    if (password.length < MIN_REGISTRATION_PASSWORD_LENGTH || password.length > MAX_REGISTRATION_PASSWORD_LENGTH) {
        return false;
    }

    return /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password) && !/[&?'"<>]/.test(password);
};
