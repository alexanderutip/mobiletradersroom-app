import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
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
    showAllAccounts?: boolean;
}

export const AccountsList = ({
    accounts,
    showAccountType = false,
    showChevron = false,
    showExpand = true,
    showAllAccounts = false
}: AccountsListProps) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const shouldShowExpand
        = !showAllAccounts && showExpand && accounts.length > ACCOUNTS_DISPLAY_LIMIT;

    const displayedAccounts = useMemo(() => {
        if (accounts.length <= ACCOUNTS_DISPLAY_LIMIT) {
            return accounts;
        }

        const priorityAccounts = selectAccountsByPriority(accounts, ACCOUNTS_DISPLAY_LIMIT);
        const priorityAccountIds = new Set(priorityAccounts.map((account) => account.account_id));
        const remainingAccounts = accounts.filter(
            (account) => !priorityAccountIds.has(account.account_id)
        );
        const prioritizedOrder = [...priorityAccounts, ...remainingAccounts];

        if (showAllAccounts) {
            return prioritizedOrder;
        }

        if (!isExpanded) {
            return priorityAccounts;
        }

        return prioritizedOrder;
    }, [accounts, isExpanded, showAllAccounts]);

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
                    showAccountType={showAccountType}
                    showChevron={showChevron}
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
