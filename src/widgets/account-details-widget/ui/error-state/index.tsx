import { Alert } from '@mui/material';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { Button } from 'shared/ui/button';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';

interface ErrorStateProps {
    onBack: () => void;
    t: (key: string) => string;
}

export const ErrorState = ({ onBack, t }: ErrorStateProps) => (
    <Page>
        <Content>
            <PageHeader onBack={onBack} />
            <Alert severity="error">
                {t('accounts.details.accountNotFound')}
            </Alert>
            <Button
                onClick={onBack}
                variant="outline"
                fullWidth
            >
                {t('accounts.details.backToAccounts')}
            </Button>
        </Content>
        <BottomNavigation />
    </Page>
);
