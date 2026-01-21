import type { AccountType } from '../types/account-types';

export type AccountTypeWithCurrency = AccountType;

export const sortAccountTypes = (
    accountTypes: Array<AccountTypeWithCurrency>
): Array<AccountTypeWithCurrency> => [...accountTypes].sort((a, b) => {
    if (a.demo_group !== b.demo_group) {
        return Number(a.demo_group) - Number(b.demo_group);
    }

    return a.group_name.localeCompare(b.group_name);
});
