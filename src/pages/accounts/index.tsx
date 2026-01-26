import { useNavigate } from 'react-router-dom';

import { AccountsList, MAX_ACCOUNTS_COUNT } from 'widgets/accounts-widget';
import { BottomNavigation } from 'widgets/bottom-navigation';

import { useBalanceInfoQuery, sortAccounts } from 'entities/account';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';
import { PageTitle } from 'shared/ui/page-title';

import { StyledCreateButton } from './styled';

export const AccountsPage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { data: accounts = [], isLoading } = useBalanceInfoQuery();

    const title = t('accounts.widget.title');

    const sortedAccounts = sortAccounts(accounts);
    const canAddAccount = accounts.length < MAX_ACCOUNTS_COUNT;

    const handleCreateAccount = () => {
        navigate('/accounts/create');
    };

    if (isLoading) {
        return null;
    }

    return (
        <Page>
            <Content>
                <PageHeader>
                    <PageTitle>
                        {title}
                    </PageTitle>
                </PageHeader>
                <AccountsList
                    accounts={sortedAccounts}
                    showAccountType
                    showChevron
                    showExpand={false}
                />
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
            </Content>
            <BottomNavigation />
        </Page>
    );
};
