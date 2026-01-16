import { Alert, Select, MenuItem, InputLabel, CircularProgress } from '@mui/material';

import { LEVERAGES } from 'entities/account';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { Input } from 'shared/ui/input';

import { createAccountTypeSelectHandler, createLeverageSelectHandler } from '../lib/handlers';
import { useCreateAccountForm } from '../model/use-create-account-form';

import type { CreateAccountContentProps } from '../types';

import {
    StyledForm,
    StyledFormControl,
    StyledDepositField
} from '../styled';

export const CreateAccountForm = (props: CreateAccountContentProps) => {
    const { t } = useTranslation();
    const {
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
        <StyledForm>
            <StyledFormControl fullWidth>
                <InputLabel id="account-type-label">
                    {t('accounts.create.accountType')}
                </InputLabel>
                <Select<number | ''>
                    labelId="account-type-label"
                    value={selectedAccountTypeId === '' ? '' : selectedAccountTypeId}
                    onChange={createAccountTypeSelectHandler(handleAccountTypeChange)}
                    label={t('accounts.create.accountType')}
                >
                    {accountTypeOptions.map((option) => (
                        <MenuItem
                            key={option.value}
                            value={option.value}
                        >
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            </StyledFormControl>

            {needsLeverageSelection && (
                <StyledFormControl fullWidth>
                    <InputLabel id="leverage-label">
                        {t('accounts.create.leverage')}
                    </InputLabel>
                    <Select<number>
                        labelId="leverage-label"
                        value={selectedLeverage}
                        onChange={createLeverageSelectHandler(handleLeverageChange)}
                        label={t('accounts.create.leverage')}
                    >
                        {LEVERAGES.map((leverage) => (
                            <MenuItem
                                key={leverage.id}
                                value={leverage.id}
                            >
                                {leverage.value}
                            </MenuItem>
                        ))}
                    </Select>
                </StyledFormControl>
            )}

            {isDemoAccount && (
                <StyledDepositField>
                    <Input
                        label={t('accounts.create.depositLabel')}
                        type="text"
                        value={deposit}
                        onChange={handleDepositChange}
                        onBlur={handleDepositBlur}
                        error={depositError}
                        fullWidth
                    />
                </StyledDepositField>
            )}

            <Button
                variant="primary"
                fullWidth
                onClick={handleSubmit}
                disabled={!canSubmit || isPending}
            >
                {isPending ? t('common.loading') : t('accounts.create.createButton')}
            </Button>
        </StyledForm>
    );
};
