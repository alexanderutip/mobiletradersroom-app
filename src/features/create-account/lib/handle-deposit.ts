import { DEFAULT_DEPOSIT } from './constants';
import { validateDeposit } from './validate-deposit';

export const cleanDepositInput = (value: string): string => value.replace(/[^\d.,\s]/g, '');

export const parseDepositValue = (value: string): number => parseFloat(value.replace(/\s/g, '').replace(',', '.'));

export const getDefaultDeposit = (): string => String(DEFAULT_DEPOSIT);

export const handleDepositChange = (
    value: string,
    setDeposit: (value: string) => void,
    setDepositError: (error: string) => void
): void => {
    const cleaned = cleanDepositInput(value);
    setDeposit(cleaned);
    setDepositError('');
};

export const handleDepositBlur = (
    deposit: string,
    depositRequiredMessage: string,
    setDepositError: (error: string) => void
): void => {
    const error = validateDeposit(deposit, depositRequiredMessage);
    setDepositError(error);
};
