import { useMutation } from '@tanstack/react-query';

import { verifyEmail } from './auth-api';

import type { VerifyEmailResponse } from './types';

export const useVerifyEmail = () => useMutation<VerifyEmailResponse, Error, string>({
    mutationFn: verifyEmail
});
