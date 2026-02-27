import { useAuthStore } from 'features/auth';

import { useTranslation } from 'shared/lib/i18n';
import { navigationService } from 'shared/lib/navigation';
import { Button } from 'shared/ui/button';

import type { Account } from 'entities/account';

interface TradeButtonProps {
    accounts: Array<Account>;
}

export const TradeButton = ({ accounts }: TradeButtonProps) => {
    const { t } = useTranslation();
    const acsToken = useAuthStore((state) => state.acsToken);
    const terminalUrl = navigationService.getMobileWebTerminalUrl();
    const hasFunds = accounts.some((account) => account.balance > 0);
    const buttonText = t('accounts.widget.tradeButton');

    if (!hasFunds || !terminalUrl) {
        return null;
    }

    const handleClick = () => {
        navigationService.navigate(terminalUrl);
    };

    return (
        <Button
            variant="primary"
            fullWidth
            onClick={handleClick}
        >
            {buttonText}
        </Button>
    );
};
