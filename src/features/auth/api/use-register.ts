import { useMutation } from '@tanstack/react-query';

import { sessionStorage } from 'shared/lib/storage';

import { register } from './auth-api';

import type { RegisterRequest, RegisterResponse } from './types';

export const useRegister = () => useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationFn: (data) => {
        sessionStorage.set('pendingActivationPassword', data.password);
        sessionStorage.set('pendingActivationEmail', data.email);

        return register(data);
    }
});
