import { useMutation } from '@tanstack/react-query';

import { changePasswordWithActivationKey } from './auth-api';

import type { ChangePasswordWithKeyRequest, ChangePasswordWithKeyResponse } from './types';

export const useVerifyRecoveryCode = () =>
    useMutation<ChangePasswordWithKeyResponse, Error, ChangePasswordWithKeyRequest>({
        mutationFn: changePasswordWithActivationKey
    });
