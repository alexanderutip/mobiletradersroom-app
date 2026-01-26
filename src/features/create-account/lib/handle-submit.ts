import { AxiosError } from 'axios';

import { handleApiError } from 'shared/lib/error-handler/api-error-handler';

import { NAVIGATION_DELAY } from './constants';
import { parseDepositValue } from './handle-deposit';

import type { HandleSubmitParams } from '../types';

export const handleSubmit = async ({
    selectedAccountTypeId,
    isDemoAccount,
    deposit,
    selectedAccountType,
    selectedLeverage,
    mutateAsync,
    setNotification,
    navigate,
    t
}: HandleSubmitParams): Promise<ReturnType<typeof setTimeout> | null> => {
    try {
        const depositValue = isDemoAccount
            ? parseDepositValue(deposit)
            : undefined;

        if (!selectedAccountType) {
            throw new Error('Account type is not selected');
        }

        const leverage = selectedAccountType.leverage > 0
            ? selectedAccountType.leverage
            : selectedLeverage;

        const result = await mutateAsync({
            group_id: Number(selectedAccountTypeId),
            leverage_id: leverage,
            deposit: depositValue
        });

        if (result?.account_id) {
            const notification: { message: string; severity: 'success' | 'error' } = {
                message: t('accounts.create.accountCreatedSuccess'),
                severity: 'success'
            };

            const timeoutId = setTimeout(() => {
                navigate(`/accounts/${result.account_id}`, {
                    state: { notification }
                });
            }, NAVIGATION_DELAY);

            return timeoutId;
        }
        setNotification({
            message: t('accounts.create.accountCreatedSuccess'),
            severity: 'success'
        });

        return null;
    } catch (error) {
        const normalizedError = error instanceof AxiosError || error instanceof Error
            ? error
            : new Error(String(error));
        const apiError = handleApiError(normalizedError);
        setNotification({
            message: apiError.message || t('accounts.create.accountCreateFailed'),
            severity: 'error'
        });

        return null;
    }
};
