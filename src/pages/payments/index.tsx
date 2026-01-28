import { BottomNavigation } from 'widgets/bottom-navigation';

import { useTranslation } from 'shared/lib/i18n';
import { Page, Content } from 'shared/ui/page-layout';
import { PageTitle } from 'shared/ui/page-title';

export const PaymentsPage = () => {
    const { t } = useTranslation();

    return (
        <Page>
            <Content>
                <PageTitle withMargin>
                    {t('menu.payments')}
                </PageTitle>
            </Content>
            <BottomNavigation />
        </Page>
    );
};
