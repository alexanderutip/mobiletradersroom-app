import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';

import type { Account } from 'entities/account';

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
        <Button
            variant="primary"
            fullWidth
            onClick={handleClick}
            sx={(theme) => ({
                marginTop: theme.spacing(theme.custom.spacing.gap.one)
            })}
        >
            {buttonText}
        </Button>
    );
};
