import { useBalanceInfoQuery, sortAccounts } from 'entities/account';

import { AccountsList } from '../accounts-list';
import { AccountsWidgetHeader } from '../accounts-widget-header';
import { TradeButton } from '../trade-button';

import { MAX_ACCOUNTS_COUNT } from './constants';

import { StyledCard } from './styled';

export const AccountsWidget = () => {
    const { data: accounts = [], isLoading } = useBalanceInfoQuery();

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
                collapse
            />
            <TradeButton accounts={sortedAccounts} />
        </StyledCard>
    );
};
