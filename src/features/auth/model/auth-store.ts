import { create } from 'zustand';
import { localStorage } from 'shared/lib/storage';
import type { ACSLoginResponse } from '../api/acs-api';

interface User {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
    isEmailVerified: boolean;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    acsToken: string | null;
    setAuth: (user: User, authResponse: ACSLoginResponse) => void;
    logout: () => void;
    init: () => void;
}

const getInitialState = () => {
    try {
        const savedToken = localStorage.get('acsToken');
        const savedUser = localStorage.get('user') as User | null;

        if (savedToken && savedUser) {
            return {
                user: savedUser,
                isAuthenticated: true,
                acsToken: savedToken
            };
        }
    } catch (error) {
        console.error('Failed to initialize auth state:', error);
    }

    return {
        user: null,
        isAuthenticated: false,
        acsToken: null
    };
};

export const useAuthStore = create<AuthState>((set) => ({
    ...getInitialState(),
    setAuth: (user, authResponse) => {
        set({ user, isAuthenticated: true, acsToken: authResponse.acsToken });
        localStorage.set('acsToken', authResponse.acsToken);
        localStorage.set('user', user);

        if (authResponse.acsUserId) {
            localStorage.set('acsUserId', String(authResponse.acsUserId));
        }

        if (authResponse.acsTokenExpire) {
            localStorage.set('acsTokenExpire', authResponse.acsTokenExpire);
        }
    },
    logout: () => {
        set({ user: null, isAuthenticated: false, acsToken: null });
        localStorage.remove('acsToken');
        localStorage.remove('user');
        localStorage.remove('acsUserId');
        localStorage.remove('acsTokenExpire');
    },
    init: () => {
        const savedToken = localStorage.get('acsToken');
        const savedUser = localStorage.get('user') as User | null;

        if (savedToken && savedUser) {
            set({
                user: savedUser,
                isAuthenticated: true,
                acsToken: savedToken
            });
        }
    }
}));
