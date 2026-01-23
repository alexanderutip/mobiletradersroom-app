import { Snackbar, Alert } from '@mui/material';

import { SNACKBAR_AUTO_HIDE_DURATION } from 'shared/constants';

export interface NotificationSnackbarProps {
    notification: {
        message: string;
        severity: 'success' | 'error';
    } | null;
    onClose: () => void;
}

export const NotificationSnackbar = ({ notification, onClose }: NotificationSnackbarProps) => {
    if (!notification) {
        return null;
    }

    return (
        <Snackbar
            open
            autoHideDuration={SNACKBAR_AUTO_HIDE_DURATION}
            onClose={onClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
            <Alert
                onClose={onClose}
                severity={notification.severity}
                sx={{ width: '100%' }}
            >
                {notification.message}
            </Alert>
        </Snackbar>
    );
};
