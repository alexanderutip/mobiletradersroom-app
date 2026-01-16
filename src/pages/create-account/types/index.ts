import type { AccountTypeWithCurrency } from 'entities/account/lib/sort-account-types';
import type { CreateAccountRequest, CreateAccountResponse } from 'entities/account/types/account-types';

export interface AccountTypeOption {
    value: number;
    label: string;
}

export interface GetMessagesParams {
    pageTitle: string;
    t: (key: string) => string;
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
    setDepositError: (error: string) => void;
    setNotification: (notification: { message: string; severity: 'success' | 'error' }) => void;
    navigate: (path: string) => void;
    pageTitle: string;
    t: (key: string) => string;
    depositRequiredMessage: string;
}

export interface CreateAccountContentProps {
    isLoading: boolean;
    accountTypeOptions: Array<AccountTypeOption>;
    accountTypesWithCurrency: Array<AccountTypeWithCurrency>;
    selectedAccountTypeId: number | '';
    selectedLeverage: number;
    needsLeverageSelection: boolean;
    isDemoAccount: boolean;
    deposit: string;
    depositError: string;
    isSubmitting: boolean;
    canSubmit: boolean;
    onAccountTypeChange: (value: number | '') => void;
    onLeverageChange: (value: number) => void;
    onDepositChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onDepositBlur: () => void;
    onSubmit: () => void;
    getButtonText: () => string;
}
