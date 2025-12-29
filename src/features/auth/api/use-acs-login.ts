import { useMutation } from '@tanstack/react-query';
import { acsLogin, type ACSLoginRequest, type ACSLoginResponse } from './acs-api';

export const useACSLogin = () => useMutation<ACSLoginResponse, Error, ACSLoginRequest>({
    mutationFn: acsLogin
});
