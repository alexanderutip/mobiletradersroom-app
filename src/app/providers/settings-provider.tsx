import { useEffect } from 'react';

import { useSettingsStore } from 'entities/settings';

export const SettingsProvider = ({ children }: { children: React.ReactNode }) => {
    const fetchSettings = useSettingsStore((state) => state.fetchSettings);

    useEffect(() => {
        fetchSettings();
    }, [fetchSettings]);

    return <>{children}</>;
};
