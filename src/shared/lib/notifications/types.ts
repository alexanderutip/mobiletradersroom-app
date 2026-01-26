export interface QueryMeta {
    skipGlobalErrorHandler?: boolean;
}

export interface Notification {
    message: string;
    severity: import('@mui/material').AlertColor;
}

export interface NotificationContextType {
    showNotification: (notification: Notification) => void;
    showError: (message: string) => void;
    showSuccess: (message: string) => void;
}

export interface NotificationProviderProps {
    children: import('react').ReactNode;
}
