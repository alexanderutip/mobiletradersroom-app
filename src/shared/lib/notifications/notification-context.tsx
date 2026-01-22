import { Snackbar, Alert } from '@mui/material';
import { createContext, useContext, useState, useCallback } from 'react';

import { SNACKBAR_AUTO_HIDE_DURATION } from 'shared/constants';

import type { Notification, NotificationContextType, NotificationProviderProps } from './types';

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within NotificationProvider');
    }

    return context;
};

export const NotificationProvider = ({ children }: NotificationProviderProps) => {
    const [notification, setNotification] = useState<Notification | null>(null);
    const [open, setOpen] = useState(false);

    const showNotification = useCallback((notif: Notification) => {
        setNotification(notif);
        setOpen(true);
    }, []);

    const showError = useCallback((message: string) => {
        showNotification({ message, severity: 'error' });
    }, [showNotification]);

    const showSuccess = useCallback((message: string) => {
        showNotification({ message, severity: 'success' });
    }, [showNotification]);

    const handleClose = useCallback(() => {
        setOpen(false);
    }, []);

    const handleExited = useCallback(() => {
        setNotification(null);
    }, []);

    return (
        <NotificationContext.Provider value={{ showNotification, showError, showSuccess }}>
            {children}
            {!!notification && (
                <Snackbar
                    open={open}
                    autoHideDuration={SNACKBAR_AUTO_HIDE_DURATION}
                    onClose={handleClose}
                    TransitionProps={{ onExited: handleExited }}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert
                        onClose={handleClose}
                        severity={notification.severity}
                        sx={{ width: '100%' }}
                    >
                        {notification.message}
                    </Alert>
                </Snackbar>
            )}
        </NotificationContext.Provider>
    );
};
