import { DEFAULT_DEPOSIT } from './constants';

import type { AccountTypeWithCurrency } from 'entities/account/lib/sort-account-types';

interface HandleAccountTypeChangeParams {
    value: number | '';
    accountTypes: Array<AccountTypeWithCurrency>;
    setSelectedAccountTypeId: (value: number | '') => void;
    setDeposit: (value: string) => void;
    setDepositError: (value: string) => void;
}

export const handleAccountTypeChange = ({
    value,
    accountTypes,
    setSelectedAccountTypeId,
    setDeposit,
    setDepositError
}: HandleAccountTypeChangeParams): void => {
    setSelectedAccountTypeId(value);

    const newType = accountTypes.find((type) => type.id === value);

    if (newType) {
        if (newType.demo_group === 0) {
            setDeposit('');
            setDepositError('');
        } else if (newType.demo_group === 1) {
            setDeposit(String(DEFAULT_DEPOSIT));
            setDepositError('');
        }
    }
};
