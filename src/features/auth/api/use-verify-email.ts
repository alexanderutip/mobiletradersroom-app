import { useMutation } from '@tanstack/react-query';
import { verifyEmail, type VerifyEmailResponse } from './auth-api';

export const useVerifyEmail = () => useMutation<VerifyEmailResponse, Error, string>({
    mutationFn: verifyEmail
});
