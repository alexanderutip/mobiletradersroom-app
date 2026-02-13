import { BottomNavigation } from 'widgets/bottom-navigation';

import { useTranslation } from 'shared/lib/i18n';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';

export const TradingPage = () => {
    const { t } = useTranslation();

    return (
        <Page withBottomMenu>
            <Content>
                <PageHeader title={t('menu.trading')} />
            </Content>
            <BottomNavigation />
        </Page>
    );
};
