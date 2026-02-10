import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import { List, ListItem } from '@mui/material';
import { useMemo, useState } from 'react';

import { selectAccountsByPriority, type Account } from 'entities/account';

import { AccountItem } from '../account-item';

import { ACCOUNTS_DISPLAY_LIMIT } from './constants';

import { StyledAccountsList, StyledExpandButton, StyledExpandIcon } from './styled';

interface AccountsListProps {
    accounts: Array<Account>;
    showAccountType?: boolean;
    showChevron?: boolean;
    showExpand?: boolean;
    activeAccountId?: number | null;
}

export const AccountsList = ({
    accounts,
    showAccountType = false,
    showChevron = false,
    showExpand = true
}: AccountsListProps) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const shouldShowExpand = showExpand && accounts.length > ACCOUNTS_DISPLAY_LIMIT;

    const displayedAccounts = useMemo(() => {
        if (accounts.length <= ACCOUNTS_DISPLAY_LIMIT) {
            return accounts;
        }

        const priorityAccounts = selectAccountsByPriority(accounts, ACCOUNTS_DISPLAY_LIMIT);

        if (!isExpanded) {
            return priorityAccounts;
        }

        const priorityAccountIds = new Set(priorityAccounts.map((account) => account.account_id));
        const remainingAccounts = accounts.filter(
            (account) => !priorityAccountIds.has(account.account_id)
        );

        return [...priorityAccounts, ...remainingAccounts];
    }, [accounts, isExpanded]);

    const handleToggle = () => {
        setIsExpanded((prev) => !prev);
    };

    if (accounts.length === 0) {
        return null;
    }

    return (
        <StyledAccountsList>
            <List
                disablePadding
                component="ul"
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: (theme) => theme.spacing(theme.custom.spacing.gap.two)
                }}
            >
                {displayedAccounts.map((account) => (
                    <ListItem
                        key={account.account_id}
                        disablePadding
                        sx={{ listStyle: 'none' }}
                    >
                        <AccountItem
                            account={account}
                            showAccountType={showAccountType}
                            showChevron={showChevron}
                        />
                    </ListItem>
                ))}
            </List>
            {shouldShowExpand && (
                <StyledExpandButton
                    onClick={handleToggle}
                    variant="text"
                    fullWidth
                >
                    <StyledExpandIcon isExpanded={isExpanded}>
                        <ExpandMoreIcon />
                    </StyledExpandIcon>
                </StyledExpandButton>
            )}
        </StyledAccountsList>
    );
};
