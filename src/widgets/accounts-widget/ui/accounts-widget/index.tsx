import { useParams } from 'react-router-dom';

import { useBalanceInfoQuery, sortAccounts } from 'entities/account';

import { NUMBER_RADIX } from 'shared/constants';

import { AccountsList } from '../accounts-list';
import { AccountsWidgetHeader } from '../accounts-widget-header';
import { TradeButton } from '../trade-button';

import { MAX_ACCOUNTS_COUNT } from './constants';

import { StyledCard } from './styled';

export const AccountsWidget = () => {
    const { accountId } = useParams<{ accountId?: string }>();
    const { data: accounts = [], isLoading } = useBalanceInfoQuery();

    const activeAccountId = accountId
        ? Number.parseInt(accountId, NUMBER_RADIX)
        : null;
    const activeAccountIdValid = activeAccountId !== null && !Number.isNaN(activeAccountId)
        ? activeAccountId
        : null;

    if (isLoading) {
        return null;
    }

    if (accounts.length === 0) {
        return null;
    }

    const sortedAccounts = sortAccounts(accounts);
    const canAddAccount = accounts.length < MAX_ACCOUNTS_COUNT;

    return (
        <StyledCard>
            <AccountsWidgetHeader
                canAddAccount={canAddAccount}
            />
            <AccountsList
                accounts={sortedAccounts}
                activeAccountId={activeAccountIdValid}
            />
            <TradeButton accounts={sortedAccounts} />
        </StyledCard>
    );
};
