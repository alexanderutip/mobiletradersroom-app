import { DEFAULT_DEPOSIT } from './constants';

import type { HandleAccountTypeChangeParams } from '../types';

export const handleAccountTypeChange = ({
    value,
    accountTypes,
    setSelectedAccountTypeId,
    setDeposit,
    setDepositError
}: HandleAccountTypeChangeParams): void => {
    setSelectedAccountTypeId(value);

    const newType = accountTypes.find((type) => type.id === value);

    if (newType) {
        if (Number(newType.demo_group) === 0) {
            setDeposit('');
            setDepositError('');
        }

        if (Number(newType.demo_group) === 1) {
            setDeposit(String(DEFAULT_DEPOSIT));
            setDepositError('');
        }
    }
};
