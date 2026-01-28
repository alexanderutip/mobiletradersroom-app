import { useEffect } from 'react';

import { useAuthStore } from 'features/auth';

import { useSettingsStore } from 'entities/settings';

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const fetchSettings = useSettingsStore((state) => state.fetchSettings);

    useEffect(() => {
        if (isAuthenticated) {
            fetchSettings();
        }
    }, [isAuthenticated, fetchSettings]);

    return <>{children}</>;
};
