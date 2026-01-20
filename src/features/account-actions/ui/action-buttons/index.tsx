import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import { TRADE_BUTTON_VARIANTS } from 'widgets/accounts-widget';

import { useBalanceInfoQuery, Account } from 'entities/account';
import { useSettingsStore } from 'entities/settings';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';

import {
    StyledActionsContainer,
    StyledActionButton
} from './styled';

interface ActionButtonsProps {
    account: Account;
    tradeButtonVariant?: number;
}

export const ActionButtons = ({ account, tradeButtonVariant = 0 }: ActionButtonsProps) => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { data: allAccounts = [] } = useBalanceInfoQuery();
    const getDemoAccountDeposits = useSettingsStore((state) => state.getDemoAccountDeposits);

    const isLiveAccount = Number(account.demo_group) === 0;
    const hasFunds = account.balance > 0;

    const liveAccountsCount = useMemo(
        () => allAccounts.filter((acc) => Number(acc.demo_group) === 0).length,
        [allAccounts]
    );

    const demoAccountDeposits = getDemoAccountDeposits();
    const canShowDeposit = isLiveAccount || demoAccountDeposits === 1;
    const canShowTransfer = isLiveAccount && liveAccountsCount > 1;
    const canShowWithdraw = isLiveAccount;
    const canShowTrading = hasFunds;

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
        navigate('/trading');
    };

    const tradeButtonKey = TRADE_BUTTON_VARIANTS[tradeButtonVariant] || TRADE_BUTTON_VARIANTS[0];
    const tradeButtonText = t(tradeButtonKey);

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
