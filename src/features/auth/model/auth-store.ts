import { create } from 'zustand';

import { localStorage } from 'shared/lib/storage';

import type { AuthState, User } from './types';

const getInitialState = () => {
    try {
        const savedToken = localStorage.get('token');
        const savedUser = localStorage.get('user') as User | null;

        if (savedToken && savedUser) {
            return {
                user: savedUser,
                isAuthenticated: true,
                token: savedToken
            };
        }
    } catch {}

    return {
        user: null,
        isAuthenticated: false,
        token: null
    };
};

export const useAuthStore = create<AuthState>((set) => ({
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
        const currentUser = localStorage.get('user') as User | null;
        if (currentUser?.email) {
            localStorage.set('lastEmail', currentUser.email);
        }
        set({ user: null, isAuthenticated: false, token: null });
        localStorage.remove('token');
        localStorage.remove('user');
        localStorage.remove('userId');
        localStorage.remove('tokenExpire');
    },
    init: () => {
        const savedToken = localStorage.get('token');
        const savedUser = localStorage.get('user') as User | null;

        if (savedToken && savedUser) {
            set({
                user: savedUser,
                isAuthenticated: true,
                token: savedToken
            });
        }
    }
}));
