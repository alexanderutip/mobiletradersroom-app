import { useMutation } from '@tanstack/react-query';
import { register, type RegisterRequest, type RegisterResponse } from './auth-api';
import { sessionStorage } from 'shared/lib/storage';

export const useRegister = () => useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationFn: (data) => {
        sessionStorage.set('pendingActivationPassword', data.password);
        sessionStorage.set('pendingActivationEmail', data.email);

        return register(data);
    }
});

