import { useMutation } from '@tanstack/react-query';
import {
    changePasswordWithActivationKey,
    type ChangePasswordWithKeyRequest,
    type ChangePasswordWithKeyResponse
} from './auth-api';

export const useVerifyRecoveryCode = () =>
    useMutation<ChangePasswordWithKeyResponse, Error, ChangePasswordWithKeyRequest>({
        mutationFn: changePasswordWithActivationKey
    });

