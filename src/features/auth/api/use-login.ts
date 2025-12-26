import { useMutation } from '@tanstack/react-query';
import { apiClient } from 'shared/api/client';
import type { LoginFormData, AuthResponse } from '../types';

const login = async (data: LoginFormData): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);

    return response.data;
};

export const useLogin = () => useMutation({
    mutationFn: login,
    onSuccess: (data) => {
        // Сохранение токена и данных пользователя
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
});
