import { useNavigate } from 'react-router-dom';

import { AccountItem } from 'widgets/accounts-widget';
import { MAX_ACCOUNTS_COUNT } from 'widgets/accounts-widget/ui/accounts-widget/constants';
import { WIDGET_TITLE_VARIANTS } from 'widgets/accounts-widget/ui/accounts-widget-header/constants';
import { BottomNavigation } from 'widgets/bottom-navigation';

import { useBalanceInfoQuery, sortAccounts } from 'entities/account';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { Logo } from 'shared/ui/logo';

import {
    StyledPage,
    StyledContent,
    StyledHeader,
    StyledTitle,
    StyledAccountsList,
    StyledCreateButton
} from './styled';

export const AccountsPage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { data: accounts = [], isLoading } = useBalanceInfoQuery();

    const [titleKey] = WIDGET_TITLE_VARIANTS;
    const title = t(titleKey);

    const sortedAccounts = sortAccounts(accounts);
    const canAddAccount = accounts.length < MAX_ACCOUNTS_COUNT;

    const handleCreateAccount = () => {
        navigate('/accounts/create');
    };

    if (isLoading) {
        return null;
    }

    return (
        <StyledPage>
            <StyledContent>
                <StyledHeader>
                    <Logo
                        width={40}
                        height={40}
                        alt="Company Logo"
                    />
                    <StyledTitle variant="h4">
                        {title}
                    </StyledTitle>
                </StyledHeader>
                <StyledAccountsList>
                    {sortedAccounts.map((account) => (
                        <AccountItem
                            key={account.account_id}
                            account={account}
                            showAccountType
                            showChevron
                        />
                    ))}
                </StyledAccountsList>
                {canAddAccount && (
                    <StyledCreateButton>
                        <Button
                            onClick={handleCreateAccount}
                            variant="primary"
                            fullWidth
                        >
                            {t('accounts.widget.addAccount')}
                        </Button>
                    </StyledCreateButton>
                )}
            </StyledContent>
            <BottomNavigation />
        </StyledPage>
    );
};
