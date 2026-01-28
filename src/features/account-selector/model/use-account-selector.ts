import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { useBalanceInfoQuery, sortAccounts } from 'entities/account';

import { NUMBER_RADIX } from 'shared/constants';

export const useAccountSelector = (currentAccountId: number) => {
    const navigate = useNavigate();
    const { data: accounts = [] } = useBalanceInfoQuery();

    const sortedAccounts = useMemo(() => sortAccounts(accounts), [accounts]);

    const currentAccount = useMemo(() => sortedAccounts.find((account) => {
        const accId = typeof account.account_id === 'string'
            ? Number.parseInt(account.account_id, NUMBER_RADIX)
            : account.account_id;

        return accId === currentAccountId;
    }), [sortedAccounts, currentAccountId]);

    const handleAccountSelect = (accountId: number) => {
        if (accountId !== currentAccountId) {
            navigate(`/accounts/${accountId}`);
        }
    };

    return {
        accounts: sortedAccounts,
        currentAccount,
        handleAccountSelect
    };
};
