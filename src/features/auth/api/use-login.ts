import { useMutation } from '@tanstack/react-query';

import { login } from './auth-api';

import type { LoginRequest } from './types';
import type { LoginResponse } from '../types';

export const useLogin = () => useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: login
});
