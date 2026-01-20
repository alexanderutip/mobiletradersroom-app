import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import {
    useAccountTypesQuery,
    useCreateAccountMutation,
    sortAccountTypes,
    DEFAULT_LEVERAGE
} from 'entities/account';

import { useTranslation } from 'shared/lib/i18n';

import {
    MIN_DEPOSIT,
    MAX_DEPOSIT
} from '../lib/constants';
import { createAccountSchema, type CreateAccountFormData } from '../lib/create-account-schema';
import { formatAccountTypeOptions } from '../lib/format-account-type-options';
import { cleanDepositInput, getDefaultDeposit } from '../lib/handle-deposit';
import { handleSubmit as handleSubmitUtil } from '../lib/handle-submit';

import type { CreateAccountContentProps } from '../types';

export const useCreateAccountForm = ({ onSuccess }: CreateAccountContentProps) => {
    const { t } = useTranslation();
    const navigate = useNavigate();

    const {
        data: accountTypes = [],
        isLoading: isLoadingTypes
    } = useAccountTypesQuery();
    const createAccountMutation = useCreateAccountMutation();
    const { isPending } = createAccountMutation;

    const accountTypesWithCurrency = useMemo(() => sortAccountTypes(accountTypes), [accountTypes]);
    const accountTypeOptions = useMemo(() => formatAccountTypeOptions(accountTypesWithCurrency),
        [accountTypesWithCurrency]);

    const form = useForm<CreateAccountFormData>({
        resolver: zodResolver(createAccountSchema(t)),
        defaultValues: {
            accountTypeId: 0,
            leverage: DEFAULT_LEVERAGE,
            deposit: getDefaultDeposit()
        },
        mode: 'onSubmit'
    });

    const {
        control,
        handleSubmit: handleFormSubmit,
        watch,
        setValue,
        formState: { errors },
        setError,
        clearErrors
    } = form;

    const watchedAccountTypeId = watch('accountTypeId');
    const watchedDeposit = watch('deposit');
    const watchedLeverage = watch('leverage');

    const selectedAccountType = accountTypesWithCurrency.find(
        (type) => type.id === watchedAccountTypeId
    );

    const isDemoAccount = Number(selectedAccountType?.demo_group) === 1;
    const needsLeverageSelection = selectedAccountType?.leverage === 0;

    const validateDeposit = () => {
        if (isDemoAccount && watchedDeposit) {
            const numValue = parseFloat(watchedDeposit.replace(/\s/g, '').replace(',', '.'));
            if (isNaN(numValue) || numValue < MIN_DEPOSIT || numValue > MAX_DEPOSIT) {
                setError('deposit', {
                    type: 'manual',
                    message: t('accounts.create.depositRequired')
                });

                return false;
            }
            clearErrors('deposit');
        }

        return true;
    };

    const submitForm = async (data: CreateAccountFormData) => {
        if (!selectedAccountType) {
            return;
        }

        if (isDemoAccount && !validateDeposit()) {
            return;
        }

        await handleSubmitUtil({
            selectedAccountTypeId: data.accountTypeId,
            isDemoAccount,
            deposit: data.deposit || '',
            selectedAccountType,
            selectedLeverage: data.leverage,
            mutateAsync: createAccountMutation.mutateAsync,
            setNotification: (notification) => {
                if (onSuccess) {
                    onSuccess(notification);
                }
            },
            navigate,
            t
        });
    };

    const handleDepositChange = (value: string): string => {
        const cleaned = cleanDepositInput(value);
        if (isDemoAccount) {
            clearErrors('deposit');
        }

        return cleaned;
    };

    const handleDepositBlur = () => {
        if (isDemoAccount) {
            validateDeposit();
        }
    };

    const isLoading = isLoadingTypes;
    const canSubmit = watchedAccountTypeId > 0
        && (!isDemoAccount || (watchedDeposit && watchedDeposit.trim() !== '' && !errors.deposit));

    useEffect(() => {
        if (accountTypeOptions.length > 0 && watchedAccountTypeId === 0) {
            const [firstOption] = accountTypeOptions;

            if (firstOption) {
                setValue('accountTypeId', firstOption.value);
            }
        }
    }, [accountTypeOptions, watchedAccountTypeId, setValue]);

    useEffect(() => {
        if (selectedAccountType) {
            if (selectedAccountType.leverage > 0) {
                setValue('leverage', selectedAccountType.leverage);
            } else {
                setValue('leverage', DEFAULT_LEVERAGE);
            }
        }
    }, [selectedAccountType, setValue]);

    useEffect(() => {
        if (selectedAccountType) {
            if (isDemoAccount) {
                setValue('deposit', getDefaultDeposit());
            } else {
                setValue('deposit', '');
                clearErrors('deposit');
            }
        }
    }, [selectedAccountType, isDemoAccount, setValue, clearErrors]);

    return {
        control,
        handleSubmit: handleFormSubmit(submitForm),
        isLoading,
        isPending,
        canSubmit,
        accountTypeOptions,
        needsLeverageSelection,
        isDemoAccount,
        errors,
        watchedAccountTypeId,
        watchedLeverage,
        watchedDeposit,
        handleDepositChange,
        handleDepositBlur
    };
};
