import { useMutation, useQueryClient } from '@tanstack/react-query';

import { createAccount } from './create-account-api';

export const useCreateAccountMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createAccount,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['balanceInfo'] });
        }
    });
};
