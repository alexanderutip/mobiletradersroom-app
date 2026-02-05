import { CircularProgress } from '@mui/material';
import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

import { AccountDetailsWidget, ErrorState } from 'widgets/account-details-widget';

import { AccountSelectorHeader } from 'features/account-selector';

import { useBalanceInfoQuery } from 'entities/account';

import { NUMBER_RADIX } from 'shared/constants';
import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { NotificationSnackbar } from 'shared/ui/notification-snackbar';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';

import { StyledTradingHistoryButton } from './styled';

export const AccountDetailsPage = () => {
    const { accountId } = useParams<{ accountId: string }>();
    const navigate = useNavigate();
    const location = useLocation();
    const { t } = useTranslation();
    const [notification, setNotification] = useState<{ message: string; severity: 'success' | 'error' } | null>(null);

    const accountIdNumber = useMemo(() => {
        if (!accountId) {
            return null;
        }

        const parsed = Number.parseInt(accountId, NUMBER_RADIX);

        if (Number.isNaN(parsed)) {
            return null;
        }

        return parsed;
    }, [accountId]);

    const { data: accounts = [], isLoading, isError, isFetching } = useBalanceInfoQuery();

    const account = useMemo(() => {
        if (!accountIdNumber || accounts.length === 0) {
            return null;
        }

        const found = accounts.find((acc) => {
            const accId = typeof acc.account_id === 'string' ? Number.parseInt(acc.account_id, NUMBER_RADIX) : acc.account_id;

            return accId === accountIdNumber;
        });

        return found;
    }, [accounts, accountIdNumber]);

    useEffect(() => {
        if (location.state && location.state.notification) {
            setNotification(location.state.notification);
        }
    }, [location.state]);

    const handleTradingHistory = () => {
        if (accountIdNumber) {
            navigate(`/trading/history/${accountIdNumber}`);
        }
    };

    const tradingHistoryText = t('accounts.details.tradingHistory');

    if (isLoading) {
        return (
            <Page>
                <Content>
                    <CircularProgress />
                </Content>
            </Page>
        );
    }

    const accountNotFound = !accountIdNumber || !account;
    const waitForRefetch = accountNotFound && accountIdNumber !== null && isFetching;

    if (waitForRefetch) {
        return (
            <Page>
                <Content>
                    <CircularProgress />
                </Content>
            </Page>
        );
    }

    if (isError || accountNotFound) {
        return (
            <ErrorState t={t} />
        );
    }

    return (
        <Page>
            <Content>
                <PageHeader
                    showBack
                    showLogo={false}
                >
                    <AccountSelectorHeader
                        accountId={accountIdNumber}
                    />
                </PageHeader>
                <AccountDetailsWidget
                    accountId={accountIdNumber}
                />
                <StyledTradingHistoryButton>
                    <Button
                        onClick={handleTradingHistory}
                        variant="outline"
                        fullWidth
                    >
                        {tradingHistoryText}
                    </Button>
                </StyledTradingHistoryButton>
            </Content>

            <NotificationSnackbar
                notification={notification}
                onClose={() => setNotification(null)}
            />
        </Page>
    );
};
