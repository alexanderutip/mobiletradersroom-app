import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import { useState } from 'react';

import { AccountItem } from '../account-item';

import { ACCOUNTS_DISPLAY_LIMIT, ACCOUNTS_COLLAPSED_LIMIT } from './constants';

import type { Account } from 'entities/account';

import { StyledAccountsList, StyledExpandButton, StyledExpandIcon } from './styled';

interface AccountsListProps {
    accounts: Array<Account>;
}

export const AccountsList = ({ accounts }: AccountsListProps) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const shouldShowExpand = accounts.length > ACCOUNTS_DISPLAY_LIMIT;
    const displayLimit = shouldShowExpand && !isExpanded
        ? ACCOUNTS_COLLAPSED_LIMIT
        : accounts.length;

    const displayedAccounts = accounts.slice(0, displayLimit);

    const handleToggle = () => {
        setIsExpanded((prev) => !prev);
    };

    if (accounts.length === 0) {
        return null;
    }

    return (
        <StyledAccountsList>
            {displayedAccounts.map((account) => (
                <AccountItem
                    key={account.account_id}
                    account={account}
                />
            ))}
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
