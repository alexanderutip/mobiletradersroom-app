import { BottomNavigation } from 'widgets/bottom-navigation';
import { WidgetsList } from 'widgets/home-widgets';

import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';

export const HomePage = () => (
    <Page withBottomMenu>
        <Content>
            <PageHeader showLogo />
            <WidgetsList />
        </Content>
        <BottomNavigation />
    </Page>
);
