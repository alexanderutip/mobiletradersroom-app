import { DECIMAL_PLACES } from 'shared/constants';
import { useTranslation } from 'shared/lib/i18n';

import type { Account } from 'entities/account';

import {
    StyledInfoSection,
    StyledInfoRow,
    StyledInfoLabel,
    StyledInfoValue
} from './styled';

interface AccountInfoSectionProps {
    account: Account;
}

export const AccountInfoSection = ({ account }: AccountInfoSectionProps) => {
    const { t } = useTranslation();

    const accountType = Number(account.demo_group) === 1
        ? t('accounts.account.demo')
        : t('accounts.account.live');

    const balance = account.balance.toFixed(DECIMAL_PLACES);

    const bonus = account.bonus.toFixed(DECIMAL_PLACES);
    const withdrawable = account.freeBalance ?? account.balance_out ?? 0;

    const withdrawableFormatted = withdrawable.toFixed(DECIMAL_PLACES);

    return (
        <StyledInfoSection>
            <StyledInfoRow>
                <StyledInfoLabel>
                    {t('accounts.details.type')}
                </StyledInfoLabel>
                <StyledInfoValue>
                    {accountType}
                </StyledInfoValue>
            </StyledInfoRow>
            <StyledInfoRow>
                <StyledInfoLabel>
                    {t('accounts.details.accountType')}
                </StyledInfoLabel>
                <StyledInfoValue>
                    {account.group}
                </StyledInfoValue>
            </StyledInfoRow>
            <StyledInfoRow>
                <StyledInfoLabel>
                    {t('accounts.details.balance')}
                </StyledInfoLabel>
                <StyledInfoValue>
                    {balance} {account.curr}
                </StyledInfoValue>
            </StyledInfoRow>
            {account.show_bonuses === 1 && (
                <StyledInfoRow>
                    <StyledInfoLabel>
                        {t('accounts.details.bonus')}
                    </StyledInfoLabel>
                    <StyledInfoValue>
                        {bonus} {account.curr}
                    </StyledInfoValue>
                </StyledInfoRow>
            )}
            {Number(account.demo_group) === 0 && withdrawable > 0 && (
                <StyledInfoRow>
                    <StyledInfoLabel>
                        {t('accounts.details.withdrawable')}
                    </StyledInfoLabel>
                    <StyledInfoValue>
                        {withdrawableFormatted} {account.curr}
                    </StyledInfoValue>
                </StyledInfoRow>
            )}
        </StyledInfoSection>
    );
};
