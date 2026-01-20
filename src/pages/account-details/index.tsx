import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { Snackbar, Alert, CircularProgress } from '@mui/material';
import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

import { AccountDetailsWidget } from 'widgets/account-details-widget';
import { BottomNavigation } from 'widgets/bottom-navigation';

import { TRADING_HISTORY_VARIANTS } from 'features/account-actions';
import { AccountSelectorHeader } from 'features/account-selector';

import { useBalanceInfoQuery } from 'entities/account';

import { SNACKBAR_AUTO_HIDE_DURATION, NUMBER_RADIX } from 'shared/constants';
import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { Logo } from 'shared/ui/logo';

import {
    StyledPage,
    StyledContent,
    StyledHeader,
    StyledBackButton,
    StyledTradingHistoryButton
} from './styled';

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

    const { data: accounts = [], isLoading, isError } = useBalanceInfoQuery();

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

    const handleBack = () => {
        navigate('/accounts');
    };

    const handleTradingHistory = () => {
        if (accountIdNumber) {
            navigate(`/trading/history/${accountIdNumber}`);
        }
    };

    const [tradingHistoryKey] = TRADING_HISTORY_VARIANTS;
    const tradingHistoryText = t(tradingHistoryKey);

    if (isLoading) {
        return (
            <StyledPage>
                <StyledContent>
                    <CircularProgress />
                </StyledContent>
                <BottomNavigation />
            </StyledPage>
        );
    }

    if (isError) {
        return (
            <StyledPage>
                <StyledContent>
                    <StyledHeader>
                        <StyledBackButton onClick={handleBack}>
                            <ArrowBackIcon />
                        </StyledBackButton>
                        <Logo
                            width={40}
                            height={40}
                            alt="Company Logo"
                        />
                    </StyledHeader>
                    <Alert severity="error">
                        {t('accounts.details.accountNotFound')}
                    </Alert>
                    <Button
                        onClick={handleBack}
                        variant="outline"
                        fullWidth
                    >
                        {t('accounts.details.backToAccounts')}
                    </Button>
                </StyledContent>
                <BottomNavigation />
            </StyledPage>
        );
    }

    if (!accountIdNumber) {
        return (
            <StyledPage>
                <StyledContent>
                    <StyledHeader>
                        <StyledBackButton onClick={handleBack}>
                            <ArrowBackIcon />
                        </StyledBackButton>
                        <Logo
                            width={40}
                            height={40}
                            alt="Company Logo"
                        />
                    </StyledHeader>
                    <Alert severity="error">
                        {t('accounts.details.accountNotFound')}
                    </Alert>
                    <Button
                        onClick={handleBack}
                        variant="outline"
                        fullWidth
                    >
                        {t('accounts.details.backToAccounts')}
                    </Button>
                </StyledContent>
                <BottomNavigation />
            </StyledPage>
        );
    }

    if (!account) {
        return (
            <StyledPage>
                <StyledContent>
                    <StyledHeader>
                        <StyledBackButton onClick={handleBack}>
                            <ArrowBackIcon />
                        </StyledBackButton>
                        <Logo
                            width={40}
                            height={40}
                            alt="Company Logo"
                        />
                    </StyledHeader>
                    <Alert severity="error">
                        {t('accounts.details.accountNotFound')}
                    </Alert>
                    <Button
                        onClick={handleBack}
                        variant="outline"
                        fullWidth
                    >
                        {t('accounts.details.backToAccounts')}
                    </Button>
                </StyledContent>
                <BottomNavigation />
            </StyledPage>
        );
    }

    return (
        <StyledPage>
            <StyledContent>
                <StyledHeader>
                    <StyledBackButton onClick={handleBack}>
                        <ArrowBackIcon />
                    </StyledBackButton>
                    <Logo
                        width={40}
                        height={40}
                        alt="Company Logo"
                    />
                    <AccountSelectorHeader
                        accountId={accountIdNumber}
                        titleVariant={0}
                    />
                </StyledHeader>
                <AccountDetailsWidget
                    accountId={accountIdNumber}
                    tradeButtonVariant={0}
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
            </StyledContent>

            {!!notification && (
                <Snackbar
                    open
                    autoHideDuration={SNACKBAR_AUTO_HIDE_DURATION}
                    onClose={() => {
                        setNotification(null);
                    }}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert
                        onClose={() => {
                            setNotification(null);
                        }}
                        severity={notification.severity}
                        sx={{ width: '100%' }}
                    >
                        {notification.message}
                    </Alert>
                </Snackbar>
            )}

            <BottomNavigation />
        </StyledPage>
    );
};
