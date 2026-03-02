import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { useAuthStore } from 'features/auth';

import { useBalanceInfoQuery, Account } from 'entities/account';
import { useSettingsStore } from 'entities/settings';

import { useTranslation } from 'shared/lib/i18n';
import { navigationService } from 'shared/lib/navigation';
import { Button } from 'shared/ui/button';

import {
    StyledActionsContainer,
    StyledActionButton
} from './styled';

interface ActionButtonsProps {
    account: Account;
}

export const ActionButtons = ({ account }: ActionButtonsProps) => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const acsToken = useAuthStore((state) => state.acsToken);
    const { data: allAccounts = [] } = useBalanceInfoQuery();
    const getDemoAccountDeposits = useSettingsStore((state) => state.getDemoAccountDeposits);

    const isLiveAccount = !account.demo_group;
    const hasFunds = account.balance > 0;

    const liveAccountsCount = useMemo(
        () => allAccounts.filter((acc) => !acc.demo_group).length,
        [allAccounts]
    );

    const demoAccountDeposits = getDemoAccountDeposits();
    const terminalUrl = navigationService.getMobileWebTerminalUrl();
    const canShowDeposit = isLiveAccount || demoAccountDeposits === 1;
    const canShowTransfer = isLiveAccount && liveAccountsCount > 1;
    const canShowWithdraw = isLiveAccount;
    const canShowTrading = hasFunds && Boolean(terminalUrl);

    const handleDeposit = () => {
        navigate('/payments/deposit', { state: { accountId: account.account_id } });
    };

    const handleWithdraw = () => {
        navigate('/payments/withdraw', { state: { accountId: account.account_id } });
    };

    const handleTransfer = () => {
        navigate('/payments/transfer', { state: { accountId: account.account_id } });
    };

    const handleTrading = () => {
        navigationService.navigate(terminalUrl);
    };

    const tradeButtonText = t('accounts.widget.tradeButton');

    return (
        <StyledActionsContainer>
            {canShowDeposit && (
                <StyledActionButton>
                    <Button
                        onClick={handleDeposit}
                        variant="primary"
                        fullWidth
                    >
                        {t('accounts.details.deposit')}
                    </Button>
                </StyledActionButton>
            )}
            {canShowTransfer && (
                <StyledActionButton>
                    <Button
                        onClick={handleTransfer}
                        variant="primary"
                        fullWidth
                    >
                        {t('accounts.details.transfer')}
                    </Button>
                </StyledActionButton>
            )}
            {canShowWithdraw && (
                <StyledActionButton>
                    <Button
                        onClick={handleWithdraw}
                        variant="primary"
                        fullWidth
                    >
                        {t('accounts.details.withdraw')}
                    </Button>
                </StyledActionButton>
            )}
            {canShowTrading && (
                <StyledActionButton>
                    <Button
                        onClick={handleTrading}
                        variant="primary"
                        fullWidth
                    >
                        {tradeButtonText}
                    </Button>
                </StyledActionButton>
            )}
        </StyledActionsContainer>
    );
};
