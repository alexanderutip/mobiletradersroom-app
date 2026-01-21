import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';

import type { Account } from 'entities/account';

import { StyledTradeButton } from './styled';

interface TradeButtonProps {
    accounts: Array<Account>;
}

export const TradeButton = ({ accounts }: TradeButtonProps) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const hasFunds = accounts.some((account) => account.balance > 0);
    const buttonText = t('accounts.widget.tradeButton');

    if (!hasFunds) {
        return null;
    }

    const handleClick = () => {
        navigate('/trading');
    };

    return (
        <StyledTradeButton
            onClick={handleClick}
            variant="contained"
            color="primary"
        >
            {buttonText}
        </StyledTradeButton>
    );
};
