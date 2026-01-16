import type { AccountTypeOption } from '../types';
import type { AccountTypeWithCurrency } from 'entities/account/lib/sort-account-types';

export const formatAccountTypeOptions = (
    accountTypes: Array<AccountTypeWithCurrency>
): Array<AccountTypeOption> => accountTypes.map((type) => {
    const accountTypeLabel = type.demo_group === 0 ? 'Live' : 'Demo';
    const currencyLabel = type.currency || '';
    const label = `${accountTypeLabel} ${type.group_name}${currencyLabel ? ` (${currencyLabel})` : ''}`;

    return {
        value: type.id,
        label
    };
});
