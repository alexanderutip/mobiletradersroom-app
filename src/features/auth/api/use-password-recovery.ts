import { useMutation } from '@tanstack/react-query';
import {
    generateRecoveryPasswordLetter,
    type PasswordRecoveryRequest,
    type PasswordRecoveryResponse
} from './auth-api';

export const usePasswordRecovery = () =>
    useMutation<PasswordRecoveryResponse, Error, PasswordRecoveryRequest>({
        mutationFn: generateRecoveryPasswordLetter
    });

