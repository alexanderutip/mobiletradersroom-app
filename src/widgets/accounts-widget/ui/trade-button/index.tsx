import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';

import { TRADE_BUTTON_VARIANTS } from './constants';

import type { Account } from 'entities/account';

import { StyledTradeButton } from './styled';

interface TradeButtonProps {
    accounts: Array<Account>;
    variant?: number;
}

export const TradeButton = ({ accounts, variant = 0 }: TradeButtonProps) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const hasFunds = accounts.some((account) => account.balance > 0);
    const buttonKey = TRADE_BUTTON_VARIANTS[variant] || TRADE_BUTTON_VARIANTS[0];
    const buttonText = t(buttonKey);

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
