import { Alert, CircularProgress } from '@mui/material';
import { Controller } from 'react-hook-form';

import { LEVERAGES } from 'entities/account';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { Input } from 'shared/ui/input';

import { DEFAULT_ACCOUNT_TYPE_ID } from '../lib/constants';
import { useCreateAccountForm } from '../model/use-create-account-form';

import type { CreateAccountContentProps } from '../types';

import {
    StyledForm,
    StyledFormControl,
    StyledDepositField,
    StyledInputLabel,
    StyledMenuItem,
    StyledSelect
} from '../styled';

export const CreateAccountForm = (props: CreateAccountContentProps) => {
    const { t } = useTranslation();
    const {
        control,
        handleSubmit,
        isLoading,
        isPending,
        canSubmit,
        accountTypeOptions,
        needsLeverageSelection,
        isDemoAccount,
        handleDepositChange,
        handleDepositBlur
    } = useCreateAccountForm(props);

    if (isLoading) {
        return <CircularProgress />;
    }

    if (accountTypeOptions.length === 0) {
        return (
            <Alert severity="info">
                {t('accounts.create.noAccountTypes')}
            </Alert>
        );
    }

    return (
        <StyledForm onSubmit={handleSubmit}>
            <StyledFormControl fullWidth>
                <StyledInputLabel id="account-type-label">
                    {t('accounts.create.accountType')}
                </StyledInputLabel>
                <Controller
                    name="accountTypeId"
                    control={control}
                    rules={{ required: true }}
                    render={({ field }) => (
                        <StyledSelect
                            labelId="account-type-label"
                            value={field.value || DEFAULT_ACCOUNT_TYPE_ID}
                            onChange={(e) => {
                                const value = typeof e.target.value === 'number'
                                    ? e.target.value
                                    : Number(e.target.value);
                                field.onChange(value);
                            }}
                            label={t('accounts.create.accountType')}
                        >
                            {accountTypeOptions.map((option) => (
                                <StyledMenuItem
                                    key={option.value}
                                    value={option.value}
                                    selected={field.value === option.value}
                                >
                                    {option.label}
                                </StyledMenuItem>
                            ))}
                        </StyledSelect>
                    )}
                />
            </StyledFormControl>

            {needsLeverageSelection && (
                <StyledFormControl fullWidth>
                    <StyledInputLabel id="leverage-label">
                        {t('accounts.create.leverage')}
                    </StyledInputLabel>
                    <Controller
                        name="leverage"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => (
                            <StyledSelect
                                labelId="leverage-label"
                                value={field.value}
                                onChange={(e) => {
                                    const value = typeof e.target.value === 'number'
                                        ? e.target.value
                                        : Number(e.target.value);
                                    field.onChange(value);
                                }}
                                label={t('accounts.create.leverage')}
                            >
                                {LEVERAGES.map((leverage) => (
                                    <StyledMenuItem
                                        key={leverage.id}
                                        value={leverage.id}
                                        selected={field.value === leverage.id}
                                    >
                                        {leverage.value}
                                    </StyledMenuItem>
                                ))}
                            </StyledSelect>
                        )}
                    />
                </StyledFormControl>
            )}

            {isDemoAccount && (
                <StyledDepositField>
                    <Controller
                        name="deposit"
                        control={control}
                        render={({ field, fieldState }) => {
                            const shouldShowError = fieldState.isTouched
                                || fieldState.error?.type === 'manual'
                                || fieldState.error?.type === 'server';

                            return (
                                <>
                                    <Input
                                        label={t('accounts.create.depositLabel')}
                                        type="text"
                                        value={field.value || ''}
                                        onChange={(e) => {
                                            const cleaned = handleDepositChange(e.target.value);
                                            field.onChange(cleaned);
                                        }}
                                        onBlur={() => {
                                            field.onBlur();
                                            handleDepositBlur();
                                        }}
                                        error={shouldShowError ? fieldState.error?.message : undefined}
                                        fullWidth
                                    />
                                </>
                            );
                        }}
                    />
                </StyledDepositField>
            )}

            <Button
                type="submit"
                variant="primary"
                fullWidth
                disabled={!canSubmit || isPending}
            >
                {isPending ? t('common.loading') : t('accounts.create.createButton')}
            </Button>
        </StyledForm>
    );
};
