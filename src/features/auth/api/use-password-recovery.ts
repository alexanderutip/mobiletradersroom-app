import { useMutation } from '@tanstack/react-query';

import { generateRecoveryPasswordLetter } from './auth-api';

import type { PasswordRecoveryRequest, PasswordRecoveryResponse } from './types';

export const usePasswordRecovery = () =>
    useMutation<PasswordRecoveryResponse, Error, PasswordRecoveryRequest>({
        mutationFn: generateRecoveryPasswordLetter
    });
