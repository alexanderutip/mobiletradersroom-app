import { useMutation } from '@tanstack/react-query';

import { changePassword, ChangePasswordRequest } from './profile-api';

export const useChangePasswordMutation = () =>
    useMutation({
        mutationFn: (data: ChangePasswordRequest) => changePassword(data)
    });
