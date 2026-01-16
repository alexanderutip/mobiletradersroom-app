import { NAVIGATION_DELAY, LEVERAGE_NOT_SET } from './constants';
import { getSuccessMessage, getCreateErrorMessage } from './get-messages';
import { parseDepositValue } from './handle-deposit';
import { validateDeposit } from './validate-deposit';

import type { HandleSubmitParams } from '../types';

export const handleSubmit = async ({
    selectedAccountTypeId,
    isDemoAccount,
    deposit,
    selectedAccountType,
    selectedLeverage,
    mutateAsync,
    setDepositError,
    setNotification,
    navigate,
    pageTitle,
    t,
    depositRequiredMessage
}: HandleSubmitParams): Promise<void> => {
    if (!selectedAccountTypeId) {
        return;
    }

    if (isDemoAccount) {
        const error = validateDeposit(deposit, depositRequiredMessage);
        if (error) {
            setDepositError(error);

            return;
        }
    }

    try {
        const depositValue = isDemoAccount
            ? parseDepositValue(deposit)
            : undefined;

        if (!selectedAccountType) {
            return;
        }

        const leverage = selectedAccountType.leverage > LEVERAGE_NOT_SET
            ? selectedAccountType.leverage
            : selectedLeverage;

        const groupId = typeof selectedAccountTypeId === 'number'
            ? selectedAccountTypeId
            : Number(selectedAccountTypeId);

        if (isNaN(groupId)) {
            return;
        }

        const result = await mutateAsync({
            group_id: groupId,
            leverage_id: leverage,
            deposit: depositValue
        });

        setNotification({
            message: getSuccessMessage({ pageTitle, t }),
            severity: 'success'
        });

        if (result?.account_id) {
            setTimeout(() => {
                navigate(`/accounts/${result.account_id}`);
            }, NAVIGATION_DELAY);
        } else {
            setTimeout(() => {
                navigate('/accounts');
            }, NAVIGATION_DELAY);
        }
    } catch {
        setNotification({
            message: getCreateErrorMessage({ pageTitle, t }),
            severity: 'error'
        });
    }
};
