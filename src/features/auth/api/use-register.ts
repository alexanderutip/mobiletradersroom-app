import { useMutation } from '@tanstack/react-query';
import { register } from './auth-api';
import type { RegisterRequest, RegisterResponse } from './types';
import { sessionStorage } from 'shared/lib/storage';

export const useRegister = () => useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationFn: (data) => {
        sessionStorage.set('pendingActivationPassword', data.password);
        sessionStorage.set('pendingActivationEmail', data.email);

        return register(data);
    }
});
