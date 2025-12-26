import { create } from 'zustand';

interface User {
    id: string;
    username: string;
    email?: string;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    token: string | null;
    setAuth: (user: User, token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: false,
    token: null,
    setAuth: (user, token) => {
        set({ user, isAuthenticated: true, token });
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
    },
    logout: () => {
        set({ user: null, isAuthenticated: false, token: null });
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    }
}));
