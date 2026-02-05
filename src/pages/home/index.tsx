import { BottomNavigation } from 'widgets/bottom-navigation';
import { FirstDepositWidget } from 'widgets/first-deposit';
import { WidgetsList } from 'widgets/home-widgets';

import { useTranslation } from 'shared/lib/i18n';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';
import { PageTitle } from 'shared/ui/page-title';

export const HomePage = () => {
    const { t } = useTranslation();

    return (
        <Page>
            <Content>
                <PageHeader>
                    <PageTitle>
                        {t('menu.home')}
                    </PageTitle>
                </PageHeader>
                <FirstDepositWidget />
                <WidgetsList />
            </Content>
            <BottomNavigation />
        </Page>
    );
};
