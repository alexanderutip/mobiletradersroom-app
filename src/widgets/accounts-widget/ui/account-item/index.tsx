import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';

import type { Account } from 'entities/account';

import {
    StyledAccountItem,
    StyledAccountInfo,
    StyledAccountType,
    StyledAccountBalance,
    StyledBalanceAmount,
    StyledBalanceCurrency
} from './styled';

interface AccountItemProps {
    account: Account;
}

export const AccountItem = ({ account }: AccountItemProps) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const accountType = account.demo_group === 1
        ? t('accounts.account.demo')
        : t('accounts.account.live');

    // eslint-disable-next-line no-magic-numbers
    const balance = account.balance.toFixed(2);
    const currency = account.curr;

    const handleClick = () => {
        navigate(`/accounts/${account.account_id}`);
    };

    return (
        <StyledAccountItem onClick={handleClick}>
            <StyledAccountInfo>
                <StyledAccountType>
                    {accountType} {account.server_account}
                </StyledAccountType>
            </StyledAccountInfo>
            <StyledAccountBalance>
                <StyledBalanceAmount>
                    {balance}
                </StyledBalanceAmount>
                <StyledBalanceCurrency>
                    {currency}
                </StyledBalanceCurrency>
            </StyledAccountBalance>
        </StyledAccountItem>
    );
};
