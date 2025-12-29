import { create } from 'zustand';
import { localStorage } from 'shared/lib/storage';
import type { LoginResponse } from '../api/auth-api';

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
    token: string | null;
    setAuth: (user: User, authResponse: LoginResponse) => void;
    logout: () => void;
    init: () => void;
}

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
    } catch (error) {
        console.error('Failed to initialize auth state:', error);
    }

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
