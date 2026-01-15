import {
    MIN_EMAIL_LENGTH_FOR_VALIDATION,
    MIN_REGISTRATION_PASSWORD_LENGTH,
    MAX_REGISTRATION_PASSWORD_LENGTH,
    EMAIL_REGEX
} from '../constants';

export const isRegistrationEmailValid = (email: string): boolean => email.includes('@') && email.length > MIN_EMAIL_LENGTH_FOR_VALIDATION && EMAIL_REGEX.test(email);

export const isRegistrationPasswordValid = (password: string): boolean => {
    if (password.length < MIN_REGISTRATION_PASSWORD_LENGTH || password.length > MAX_REGISTRATION_PASSWORD_LENGTH) {
        return false;
    }

    return /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password) && !/[&?'"<>]/.test(password);
};
