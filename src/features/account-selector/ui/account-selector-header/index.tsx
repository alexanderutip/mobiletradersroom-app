import { ExpandMore as ExpandMoreIcon } from '@mui/icons-material';
import { useState } from 'react';

import { useTranslation } from 'shared/lib/i18n';

import { ACCOUNT_DETAILS_TITLE_VARIANTS } from '../../lib/constants';
import { useAccountSelector } from '../../model/use-account-selector';
import { AccountDropdown } from '../account-dropdown';

import {
    StyledTitle,
    StyledTitleContainer,
    StyledExpandIcon
} from './styled';

interface AccountSelectorHeaderProps {
    accountId: number;
    titleVariant?: number;
}

export const AccountSelectorHeader = ({
    accountId,
    titleVariant = 0
}: AccountSelectorHeaderProps) => {
    const { t } = useTranslation();
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const { accounts, currentAccount, handleAccountSelect } = useAccountSelector(accountId);

    const titleKey = ACCOUNT_DETAILS_TITLE_VARIANTS[titleVariant]
        || ACCOUNT_DETAILS_TITLE_VARIANTS[0];
    const title = t(titleKey);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const open = Boolean(anchorEl);

    if (!currentAccount) {
        return null;
    }

    return (
        <>
            <StyledTitleContainer onClick={handleClick}>
                <StyledTitle variant="h4">
                    {title}{currentAccount.server_account}
                </StyledTitle>
                <StyledExpandIcon isOpen={open}>
                    <ExpandMoreIcon />
                </StyledExpandIcon>
            </StyledTitleContainer>
            <AccountDropdown
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                accounts={accounts}
                currentAccountId={accountId}
                onSelect={handleAccountSelect}
            />
        </>
    );
};
