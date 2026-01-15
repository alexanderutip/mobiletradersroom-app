import { useMutation } from '@tanstack/react-query';

import { sessionStorage } from 'shared/lib/storage';

import { verifyEmailCode } from './auth-api';

import type { VerifyEmailCodeRequest, VerifyEmailCodeResponse } from './types';

export const useVerifyEmailCode = () => useMutation<VerifyEmailCodeResponse, Error, VerifyEmailCodeRequest>({
    mutationFn: async (data) => {
        const password = sessionStorage.get<string>('pendingActivationPassword');
        const email = sessionStorage.get<string>('pendingActivationEmail');

        if (!password || email !== data.email) {
            throw new Error('Password not found. Please register again.');
        }

        const result = await verifyEmailCode({
            ...data,
            password
        });

        sessionStorage.remove('pendingActivationPassword');
        sessionStorage.remove('pendingActivationEmail');

        return result;
    }
});
