import { create } from 'zustand';

import { localStorage } from 'shared/lib/storage';

import type { AuthState } from './types';

const getInitialState = () => {
    try {
        const savedToken = localStorage.get('token');
        const savedUser = localStorage.get('user');
        const acsToken = localStorage.get('acsToken');
        const acsUserId = localStorage.get('acsUserId');

        if (savedToken && savedUser) {
            return {
                user: savedUser,
                isAuthenticated: true,
                token: savedToken,
                acsToken,
                acsUserId
            };
        }
    } catch {}

    return {
        user: null,
        isAuthenticated: false,
        token: null,
        acsToken: null,
        acsUserId: null
    };
};

export const useAuthStore = create<AuthState>((set, get) => ({
    ...getInitialState(),
    setAuth: (user, authResponse) => {
        set({ user, isAuthenticated: true, token: authResponse.token });
        localStorage.set('token', authResponse.token);
        localStorage.set('user', user);

        if (authResponse.userId) {
            localStorage.set('userId', String(authResponse.userId));
        }

        if (authResponse.tokenExpire) {
            localStorage.set('tokenExpire', authResponse.tokenExpire);
        }
    },
    logout: () => {
        const state = get();

        if (!state.isAuthenticated) {
            return;
        }

        const currentUser = localStorage.get('user');
        if (currentUser?.email) {
            localStorage.set('lastEmail', currentUser.email);
        }

        if (typeof window !== 'undefined' && window.location) {
            localStorage.set('lastVisitedPage', window.location.pathname);
        }

        set({
            user: null,
            isAuthenticated: false,
            token: null,
            acsToken: null,
            acsUserId: null
        });
        localStorage.remove('token');
        localStorage.remove('user');
        localStorage.remove('userId');
        localStorage.remove('tokenExpire');
        localStorage.remove('acsToken');
        localStorage.remove('acsUserId');
        localStorage.remove('connectionInfo');
    },
    setAcsCredentials: (acsToken, acsUserId) => {
        set({ acsToken, acsUserId });
        localStorage.set('acsToken', acsToken);
        localStorage.set('acsUserId', acsUserId);
    },
    init: () => {
        const savedToken = localStorage.get('token');
        const savedUser = localStorage.get('user');
        const acsToken = localStorage.get('acsToken');
        const acsUserId = localStorage.get('acsUserId');

        if (savedToken && savedUser) {
            set({
                user: savedUser,
                isAuthenticated: true,
                token: savedToken,
                acsToken,
                acsUserId
            });
        }
    }
}));

export const authStore = useAuthStore;
