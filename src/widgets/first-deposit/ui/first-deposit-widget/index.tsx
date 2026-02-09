import { Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { useBalanceInfoQuery } from 'entities/account';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';

import { StyledCard } from './styled';

const ACCOUNTS_CREATE_PATH = '/accounts/create';
const PAYMENTS_PATH = '/payments';

export const FirstDepositWidget = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { data: accounts = [], isLoading } = useBalanceInfoQuery();

    if (isLoading) {
        return null;
    }

    const liveAccounts = accounts.filter((account) => !account.demo_group);
    const hasLive = liveAccounts.length > 0;
    const hasAtLeastOneFundedLive = liveAccounts.some((account) => account.balance > 0);

    if (hasLive && hasAtLeastOneFundedLive) {
        return null;
    }

    const handleOpenAccount = () => {
        navigate(ACCOUNTS_CREATE_PATH);
    };

    const handleDeposit = () => {
        navigate(PAYMENTS_PATH);
    };

    if (!hasLive) {
        return (
            <StyledCard>
                <Typography variant="body1">
                    {t('accounts.firstDeposit.openAccountMessage')}
                </Typography>
                <Button
                    onClick={handleOpenAccount}
                    variant="primary"
                    fullWidth
                >
                    {t('accounts.widget.addAccount')}
                </Button>
            </StyledCard>
        );
    }

    return (
        <StyledCard>
            <Typography variant="body1">
                {t('accounts.firstDeposit.depositMessage')}
            </Typography>
            <Button
                onClick={handleDeposit}
                variant="primary"
                fullWidth
            >
                {t('accounts.firstDeposit.depositButton')}
            </Button>
        </StyledCard>
    );
};
