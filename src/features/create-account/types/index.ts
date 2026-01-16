import type { AccountTypeWithCurrency, CreateAccountRequest, CreateAccountResponse } from 'entities/account';
import type { NavigateFunction } from 'react-router-dom';

export interface AccountTypeOption {
    value: number;
    label: string;
}

export interface HandleAccountTypeChangeParams {
    value: number | '';
    accountTypes: Array<AccountTypeWithCurrency>;
    setSelectedAccountTypeId: (value: number | '') => void;
    setDeposit: (value: string) => void;
    setDepositError: (value: string) => void;
}

export interface HandleSubmitParams {
    selectedAccountTypeId: number | '';
    isDemoAccount: boolean;
    deposit: string;
    selectedAccountType: AccountTypeWithCurrency | undefined;
    selectedLeverage: number;
    mutateAsync: (variables: CreateAccountRequest) => Promise<CreateAccountResponse['values'] | undefined>;
    setNotification: (notification: { message: string; severity: 'success' | 'error' }) => void;
    navigate: NavigateFunction;
    t: (key: string) => string;
}

export interface CreateAccountContentProps {
    onSuccess?: (notification: { message: string; severity: 'success' | 'error' }) => void;
}
