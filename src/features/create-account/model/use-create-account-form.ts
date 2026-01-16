import { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import {
    useAccountTypesQuery,
    useCreateAccountMutation,
    sortAccountTypes,
    DEFAULT_LEVERAGE
} from 'entities/account';

import { useTranslation } from 'shared/lib/i18n';

import { LEVERAGE_NOT_SET } from '../lib/constants';
import { formatAccountTypeOptions } from '../lib/format-account-type-options';
import { handleAccountTypeChange as handleAccountTypeChangeUtil } from '../lib/handle-account-type-change';
import { handleDepositChange as handleDepositChangeUtil, handleDepositBlur as handleDepositBlurUtil, getDefaultDeposit } from '../lib/handle-deposit';
import { handleSubmit as handleSubmitUtil } from '../lib/handle-submit';

import type { CreateAccountContentProps } from '../types';

export const useCreateAccountForm = ({ onSuccess }: CreateAccountContentProps) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [selectedAccountTypeId, setSelectedAccountTypeId] = useState<number | ''>('');
    const [selectedLeverage, setSelectedLeverage] = useState<number>(DEFAULT_LEVERAGE);
    const [deposit, setDeposit] = useState<string>(getDefaultDeposit());
    const [depositError, setDepositError] = useState<string>('');

    const {
        data: accountTypes = [],
        isLoading: isLoadingTypes
    } = useAccountTypesQuery();
    const createAccountMutation = useCreateAccountMutation();
    const { isPending } = createAccountMutation;

    const accountTypesWithCurrency = useMemo(() => sortAccountTypes(accountTypes), [accountTypes]);
    const accountTypeOptions = useMemo(() => formatAccountTypeOptions(accountTypesWithCurrency),
        [accountTypesWithCurrency]);

    const selectedAccountType = accountTypesWithCurrency.find(
        (type) => type.id === selectedAccountTypeId
    );

    const isDemoAccount = selectedAccountType?.demo_group === 1;
    const needsLeverageSelection = selectedAccountType?.leverage === LEVERAGE_NOT_SET;

    useEffect(() => {
        if (selectedAccountType) {
            if (selectedAccountType.leverage > LEVERAGE_NOT_SET) {
                setSelectedLeverage(selectedAccountType.leverage);
            } else {
                setSelectedLeverage(DEFAULT_LEVERAGE);
            }
        }
    }, [selectedAccountType]);

    const handleDepositChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        handleDepositChangeUtil(e.target.value, setDeposit, setDepositError);
    }, []);

    const handleDepositBlur = useCallback(() => {
        handleDepositBlurUtil(deposit, t('accounts.create.depositRequired'), setDepositError);
    }, [deposit, t]);

    const handleAccountTypeChange = useCallback((value: number | '') => {
        handleAccountTypeChangeUtil({
            value,
            accountTypes: accountTypesWithCurrency,
            setSelectedAccountTypeId,
            setDeposit,
            setDepositError
        });
    }, [accountTypesWithCurrency]);

    const handleLeverageChange = useCallback((value: number) => {
        setSelectedLeverage(value);
    }, []);

    const handleSubmit = useCallback(async () => {
        await handleSubmitUtil({
            selectedAccountTypeId,
            isDemoAccount,
            deposit,
            selectedAccountType,
            selectedLeverage,
            mutateAsync: createAccountMutation.mutateAsync,
            setNotification: (notification) => {
                if (onSuccess) {
                    onSuccess(notification);
                }
            },
            navigate,
            t
        });
    }, [
        selectedAccountTypeId,
        isDemoAccount,
        deposit,
        selectedAccountType,
        selectedLeverage,
        createAccountMutation.mutateAsync,
        navigate,
        t,
        onSuccess
    ]);

    const isLoading = isLoadingTypes;
    const canSubmit = selectedAccountTypeId !== '' && (!isDemoAccount || !depositError);

    return {
        selectedAccountTypeId,
        selectedLeverage,
        deposit,
        depositError,
        isLoading,
        isPending,
        canSubmit,
        accountTypeOptions,
        needsLeverageSelection,
        isDemoAccount,
        handleAccountTypeChange,
        handleLeverageChange,
        handleDepositChange,
        handleDepositBlur,
        handleSubmit
    };
};
