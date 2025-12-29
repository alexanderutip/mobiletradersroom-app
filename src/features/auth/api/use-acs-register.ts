import { useMutation } from '@tanstack/react-query';
import { acsRegister, type ACSRegisterRequest, type ACSRegisterResponse } from './acs-api';
import { sessionStorage } from 'shared/lib/storage';

export const useACSRegister = () => useMutation<ACSRegisterResponse, Error, ACSRegisterRequest>({
    mutationFn: (data) => {
        sessionStorage.set('pendingActivationPassword', data.password);
        sessionStorage.set('pendingActivationEmail', data.email);

        return acsRegister(data);
    }
});
