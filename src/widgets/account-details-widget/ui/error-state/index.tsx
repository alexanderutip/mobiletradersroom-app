import { Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';

import { Button } from 'shared/ui/button';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';

interface ErrorStateProps {
    t: (key: string) => string;
}

export const ErrorState = ({ t }: ErrorStateProps) => {
    const navigate = useNavigate();

    return (
        <Page>
            <Content>
                <PageHeader
                    showBack
                    title={t('accounts.widget.title')}
                />
                <Alert severity="error">
                    {t('accounts.details.accountNotFound')}
                </Alert>
                <Button
                    onClick={() => navigate(-1)}
                    variant="outline"
                    fullWidth
                >
                    {t('accounts.details.backToAccounts')}
                </Button>
            </Content>
        </Page>
    );
};
