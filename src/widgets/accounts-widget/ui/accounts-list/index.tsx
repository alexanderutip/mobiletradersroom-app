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
    collapse?: boolean;
}

export const AccountsList = ({
    accounts,
    showAccountType = false,
    showChevron = false,
    collapse = false
}: AccountsListProps) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const showExpand
        = collapse && accounts.length > ACCOUNTS_DISPLAY_LIMIT;

    const displayedAccounts = useMemo(() => {
        if (showExpand && !isExpanded) {
            return selectAccountsByPriority(accounts, ACCOUNTS_DISPLAY_LIMIT);
        }

        return accounts;
    }, [accounts, isExpanded, showExpand]);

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
            {showExpand && (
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
