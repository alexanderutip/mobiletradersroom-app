import { CircularProgress, Alert } from '@mui/material';

import { useBalanceInfoQuery } from 'entities/account';

import { AccountActionsSection } from '../account-actions-section';
import { AccountInfoSection } from '../account-info-section';
import { RecentPaymentsSection } from '../recent-payments-section';

import { StyledWidget } from './styled';

interface AccountDetailsWidgetProps {
    accountId: number;
    tradeButtonVariant?: number;
}

export const AccountDetailsWidget = ({
    accountId,
    tradeButtonVariant = 0
}: AccountDetailsWidgetProps) => {
    const { data: accounts = [], isLoading } = useBalanceInfoQuery();

    if (isLoading) {
        return (
            <StyledWidget>
                <CircularProgress />
            </StyledWidget>
        );
    }

    const account = accounts.find((acc) => {
        const accId = typeof acc.account_id === 'string' ? Number.parseInt(acc.account_id, 10) : acc.account_id;

        return accId === accountId;
    });

    if (!account) {
        return (
            <StyledWidget>
                <Alert severity="error">
                    Account not found
                </Alert>
            </StyledWidget>
        );
    }

    return (
        <StyledWidget>
            <AccountInfoSection account={account} />
            <AccountActionsSection
                account={account}
                tradeButtonVariant={tradeButtonVariant}
            />
            <RecentPaymentsSection accountId={accountId} />
        </StyledWidget>
    );
};
