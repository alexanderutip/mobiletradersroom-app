import { BottomNavigation } from 'widgets/bottom-navigation';
import { WidgetsList } from 'widgets/home-widgets';

import { useTranslation } from 'shared/lib/i18n';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';
import { PageTitle } from 'shared/ui/page-title';

export const HomePage = () => {
    const { t } = useTranslation();

    return (
        <Page withBottomMenu>
            <Content>
                <PageHeader>
                    <PageTitle>
                        {t('menu.home')}
                    </PageTitle>
                </PageHeader>
                <WidgetsList />
            </Content>
            <BottomNavigation />
        </Page>
    );
};
