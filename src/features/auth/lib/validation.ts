import {
    MIN_RECOVERY_EMAIL_LENGTH,
    EMAIL_REGEX
} from '../constants';

export const isRecoveryEmailValid = (email: string): boolean => {
    const hasAtSymbol = email.includes('@');
    const hasValidChars = EMAIL_REGEX.test(email);
    const isLongEnough = email.length > MIN_RECOVERY_EMAIL_LENGTH;

    return hasAtSymbol && hasValidChars && isLongEnough;
};
