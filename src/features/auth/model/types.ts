import type { LoginResponse } from '../types';

export interface User {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
    isEmailVerified: boolean;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    token: string | null;
    setAuth: (user: User, authResponse: LoginResponse) => void;
    logout: () => void;
    init: () => void;
}
