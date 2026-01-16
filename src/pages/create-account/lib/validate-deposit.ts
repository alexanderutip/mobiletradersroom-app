import { MIN_DEPOSIT, MAX_DEPOSIT } from './constants';

export const validateDeposit = (value: string, errorMessage: string): string => {
    if (!value || value.trim() === '') {
        return errorMessage;
    }

    const numValue = parseFloat(value.replace(/\s/g, '').replace(',', '.'));

    if (isNaN(numValue) || numValue < MIN_DEPOSIT || numValue > MAX_DEPOSIT) {
        return errorMessage;
    }

    return '';
};
