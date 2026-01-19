import { Snackbar, Alert } from '@mui/material';
import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { Button } from 'shared/ui/button';
import { Logo } from 'shared/ui/logo';

import {
    StyledPage,
    StyledContent,
    StyledHeader,
    StyledTitle,
    StyledInfo
} from './styled';

export const AccountDetailsPage = () => {
    const { accountId } = useParams<{ accountId: string }>();
    const navigate = useNavigate();
    const location = useLocation();
    const [notification, setNotification] = useState<{ message: string; severity: 'success' | 'error' } | null>(null);

    useEffect(() => {
        if (location.state && location.state.notification) {
            setNotification(location.state.notification);
        }
    }, [location.state]);

    const handleBack = () => {
        navigate('/accounts');
    };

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
                        Информация по счету
                    </StyledTitle>
                </StyledHeader>
                <StyledInfo>
                    <p>ID счета: {accountId}</p>
                    <p>Страница находится в разработке</p>
                </StyledInfo>
                <Button
                    onClick={handleBack}
                    variant="outline"
                    fullWidth
                >
                    Назад к списку счетов
                </Button>
            </StyledContent>

            {!!notification && (
                <Snackbar
                    open
                    autoHideDuration={3000}
                    onClose={() => setNotification(null)}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert
                        onClose={() => setNotification(null)}
                        severity={notification.severity}
                        sx={{ width: '100%' }}
                    >
                        {notification.message}
                    </Alert>
                </Snackbar>
            )}

            <BottomNavigation />
        </StyledPage>
    );
};
