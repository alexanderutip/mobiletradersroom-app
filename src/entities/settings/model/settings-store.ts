import { create } from 'zustand';

import { fetchSettings } from '../api/settings-api';

import type { Settings } from '../types';

interface SettingsState {
    settings: Settings | null;
    isLoading: boolean;
    isInitialized: boolean;
    fetchSettings: () => Promise<void>;
    getDemoAccountDeposits: () => number;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
    settings: null,
    isLoading: false,
    isInitialized: false,
    fetchSettings: async () => {
        const { isInitialized } = get();

        if (isInitialized && get().settings) {
            return;
        }

        set({ isLoading: true });

        try {
            const settings = await fetchSettings();
            set({
                settings,
                isLoading: false,
                isInitialized: true
            });
        } catch (error) {
            set({ isLoading: false });
            throw error;
        }
    },
    getDemoAccountDeposits: () => {
        const { settings } = get();

        return settings?.demo_account_deposits ?? 0;
    }
}));

export const settingsStore = useSettingsStore;
