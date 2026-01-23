import { authStore } from 'features/auth/model/auth-store';

import {
    ERROR_NUMBER_AUTHORIZATION_REQUIRED,
    ERROR_NUMBER_WRONG_AUTHENTICATION_TOKEN
} from 'shared/constants/api';

export interface ApiResponse {
    result?: string;
    error_number?: number;
    description?: string;
}

export function isApiResponse(response: unknown): response is ApiResponse {
    return (
        typeof response === 'object'
        && response !== null
        && ('result' in response || 'error_number' in response || 'description' in response)
    );
}

export const isAuthorizationError = (response: ApiResponse | unknown): boolean => {
    if (!isApiResponse(response)) {
        return false;
    }

    const errorNumber = response.error_number;

    return (
        errorNumber === ERROR_NUMBER_AUTHORIZATION_REQUIRED
        || errorNumber === ERROR_NUMBER_WRONG_AUTHENTICATION_TOKEN
    );
};

export const handleAuthorizationError = (): void => {
    const state = authStore.getState();
    const { isAuthenticated } = state;

    if (!isAuthenticated) {
        return;
    }

    state.logout();

    if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
        window.location.href = '/login';
    }
};
