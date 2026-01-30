import { CircularProgress, Alert } from '@mui/material';
import { useMemo } from 'react';

import { useBalanceInfoQuery } from 'entities/account';

import { useTranslation } from 'shared/lib/i18n';

import { AccountActionsSection } from '../account-actions-section';
import { AccountInfoSection } from '../account-info-section';
import { RecentPaymentsSection } from '../recent-payments-section';

import { StyledWidget } from './styled';

interface AccountDetailsWidgetProps {
    accountId: number;
}

export const AccountDetailsWidget = ({
    accountId
}: AccountDetailsWidgetProps) => {
    const { t } = useTranslation();
    const { data: accounts = [], isLoading, isFetching } = useBalanceInfoQuery();

    const account = useMemo(() => {
        if (isLoading || accounts.length === 0) {
            return null;
        }

        return accounts.find((acc) => {
            const accId = typeof acc.account_id === 'string' ? Number.parseInt(acc.account_id, 10) : acc.account_id;

            return accId === accountId;
        });
    }, [accounts, accountId, isLoading]);

    if (isLoading) {
        return (
            <StyledWidget>
                <CircularProgress />
            </StyledWidget>
        );
    }

    if (!account && isFetching) {
        return (
            <StyledWidget>
                <CircularProgress />
            </StyledWidget>
        );
    }

    if (!account) {
        return (
            <StyledWidget>
                <Alert severity="error">
                    {t('accounts.details.accountNotFound')}
                </Alert>
            </StyledWidget>
        );
    }

    return (
        <StyledWidget>
            <AccountInfoSection account={account} />
            <AccountActionsSection
                account={account}
            />
            <RecentPaymentsSection accountId={accountId} />
        </StyledWidget>
    );
};
