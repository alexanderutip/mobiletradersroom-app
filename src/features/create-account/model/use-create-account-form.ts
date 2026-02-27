import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo, useRef } from 'react';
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
    LEVERAGE_NOT_SET,
    DEFAULT_ACCOUNT_TYPE_ID,
    MAX_DEPOSIT
} from '../lib/constants';
import { createAccountSchema, type CreateAccountFormData } from '../lib/create-account-schema';
import { formatAccountTypeOptions } from '../lib/format-account-type-options';
import { cleanDepositInput, getDefaultDeposit, parseDepositValue } from '../lib/handle-deposit';
import { handleSubmit as handleSubmitUtil } from '../lib/handle-submit';

import type { CreateAccountContentProps } from '../types';

export const useCreateAccountForm = ({ onSuccess }: CreateAccountContentProps) => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const navigationTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const {
        data: accountTypes = [],
        isLoading: isLoadingTypes
    } = useAccountTypesQuery();
    const createAccountMutation = useCreateAccountMutation();
    const { isPending } = createAccountMutation;

    const accountTypesWithCurrency = useMemo(() => sortAccountTypes(accountTypes), [accountTypes]);
    const accountTypeOptions = useMemo(() => formatAccountTypeOptions(accountTypesWithCurrency),
        [accountTypesWithCurrency]);

    const schema = useMemo(
        () => createAccountSchema(t, accountTypesWithCurrency),
        [t, accountTypesWithCurrency]
    );

    const form = useForm<CreateAccountFormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            accountTypeId: DEFAULT_ACCOUNT_TYPE_ID,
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
        clearErrors,
        trigger
    } = form;

    const watchedAccountTypeId = watch('accountTypeId');
    const watchedDeposit = watch('deposit');
    const watchedLeverage = watch('leverage');

    const selectedAccountType = accountTypesWithCurrency.find(
        (type) => type.id === watchedAccountTypeId
    );

    const isDemoAccount = selectedAccountType?.demo_group ?? false;
    const needsLeverageSelection = !isDemoAccount
        && selectedAccountType?.leverage === LEVERAGE_NOT_SET;

    const submitForm = async (data: CreateAccountFormData) => {
        const timeoutId = await handleSubmitUtil({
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

        if (timeoutId) {
            navigationTimeoutRef.current = timeoutId;
        }
    };

    const handleDepositChange = (value: string): string => {
        const cleaned = cleanDepositInput(value);

        if (!cleaned || cleaned.trim() === '') {
            if (isDemoAccount) {
                clearErrors('deposit');
            }

            return cleaned;
        }

        const numValue = parseDepositValue(cleaned);

        if (!isNaN(numValue) && numValue > MAX_DEPOSIT) {
            const maxValueStr = String(MAX_DEPOSIT);
            if (isDemoAccount) {
                clearErrors('deposit');
            }

            return maxValueStr;
        }

        if (isDemoAccount) {
            clearErrors('deposit');
        }

        return cleaned;
    };

    const handleDepositBlur = () => {
        if (isDemoAccount) {
            trigger('deposit');
        }
    };

    const isLoading = isLoadingTypes;
    const canSubmit = watchedAccountTypeId > DEFAULT_ACCOUNT_TYPE_ID
        && (!isDemoAccount || (watchedDeposit && watchedDeposit.trim() !== '' && !errors.deposit));

    useEffect(() => {
        if (accountTypeOptions.length > 0 && watchedAccountTypeId === DEFAULT_ACCOUNT_TYPE_ID) {
            const [firstOption] = accountTypeOptions;

            if (firstOption) {
                setValue('accountTypeId', firstOption.value);
            }
        }
    }, [accountTypeOptions, watchedAccountTypeId, setValue]);

    useEffect(() => {
        if (selectedAccountType) {
            if (selectedAccountType.leverage > LEVERAGE_NOT_SET) {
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

    useEffect(() => () => {
        if (navigationTimeoutRef.current) {
            clearTimeout(navigationTimeoutRef.current);
            navigationTimeoutRef.current = null;
        }
    }, []);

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
