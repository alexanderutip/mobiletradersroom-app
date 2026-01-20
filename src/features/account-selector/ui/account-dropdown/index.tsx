import { Menu, Typography } from '@mui/material';

import { DECIMAL_PLACES } from 'shared/constants';
import { useTranslation } from 'shared/lib/i18n';

import type { Account } from 'entities/account';

import {
    StyledMenuItem,
    StyledAccountInfo,
    StyledAccountType,
    StyledAccountBalance,
    StyledBalanceAmount,
    StyledBalanceCurrency
} from './styled';

interface AccountDropdownProps {
    anchorEl: HTMLElement | null;
    open: boolean;
    onClose: () => void;
    accounts: Array<Account>;
    currentAccountId: number;
    onSelect: (accountId: number) => void;
}

export const AccountDropdown = ({
    anchorEl,
    open,
    onClose,
    accounts,
    currentAccountId,
    onSelect
}: AccountDropdownProps) => {
    const { t } = useTranslation();

    const handleSelect = (accountId: number) => {
        onSelect(accountId);
        onClose();
    };

    return (
        <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={onClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left'
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'left'
            }}
        >
            {accounts.map((account) => {
                const accountType = Number(account.demo_group) === 1
                    ? t('accounts.account.demo')
                    : t('accounts.account.live');

                const balance = account.balance.toFixed(DECIMAL_PLACES);
                const isSelected = Number(account.account_id) === Number(currentAccountId);

                return (
                    <StyledMenuItem
                        key={account.account_id}
                        selected={isSelected}
                        onClick={() => {
                            handleSelect(account.account_id);
                        }}
                    >
                        <StyledAccountInfo>
                            <StyledAccountType>
                                {accountType} {account.server_account}
                            </StyledAccountType>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                {account.group}
                            </Typography>
                        </StyledAccountInfo>
                        <StyledAccountBalance>
                            <StyledBalanceAmount>
                                {balance}
                            </StyledBalanceAmount>
                            <StyledBalanceCurrency>
                                {account.curr}
                            </StyledBalanceCurrency>
                        </StyledAccountBalance>
                    </StyledMenuItem>
                );
            })}
        </Menu>
    );
};
