import { ChevronRight as ChevronRightIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';

import type { Account } from 'entities/account';

import {
    StyledAccountCard,
    StyledAccountInfo,
    StyledAccountType,
    StyledAccountNumber,
    StyledAccountBalance,
    StyledBalanceAmount,
    StyledBalanceCurrency,
    StyledChevronIcon
} from './styled';

interface AccountCardProps {
    account: Account;
}

export const AccountCard = ({ account }: AccountCardProps) => {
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
        <StyledAccountCard onClick={handleClick}>
            <StyledAccountInfo>
                <StyledAccountType>
                    {accountType} {account.server_account}
                </StyledAccountType>
                <StyledAccountNumber>
                    Тип: {accountType}
                </StyledAccountNumber>
            </StyledAccountInfo>
            <StyledAccountBalance>
                <StyledBalanceAmount>
                    {balance}
                </StyledBalanceAmount>
                <StyledBalanceCurrency>
                    {currency}
                </StyledBalanceCurrency>
            </StyledAccountBalance>
            <StyledChevronIcon>
                <ChevronRightIcon />
            </StyledChevronIcon>
        </StyledAccountCard>
    );
};
