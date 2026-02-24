import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateAccountInfo } from './profile-api';
import { ACCOUNT_INFO_QUERY_KEY } from './use-account-info-query';

export const useUpdateAccountInfoMutation = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateAccountInfo,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ACCOUNT_INFO_QUERY_KEY });
        }
    });
};
