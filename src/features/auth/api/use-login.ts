import { useMutation } from '@tanstack/react-query';
import { apiClient } from 'shared/api/client';
import { localStorage } from 'shared/lib/storage';
import type { LoginFormData, AuthResponse } from '../types';

const login = async (data: LoginFormData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);

    return response.data;
};

export const useLogin = () => useMutation({
    mutationFn: login,
    onSuccess: (data) => {
        if (data.acsToken) {
            localStorage.set('acsToken', data.acsToken);
        }
        if (data.user) {
            localStorage.set('user', data.user);
        }
    }
});
