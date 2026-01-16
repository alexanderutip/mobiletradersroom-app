import { Alert, Select, MenuItem, InputLabel, CircularProgress, SelectChangeEvent } from '@mui/material';

import { LEVERAGES } from 'entities/account/constants/leverages';

import { useTranslation } from 'shared/lib/i18n';
import { Button } from 'shared/ui/button';
import { Input } from 'shared/ui/input';

import type { AccountTypeWithCurrency } from 'entities/account/lib/sort-account-types';

import {
    StyledForm,
    StyledFormControl,
    StyledDepositField
} from '../styled';

interface AccountTypeOption {
    value: number;
    label: string;
}

interface CreateAccountContentProps {
    isLoading: boolean;
    accountTypeOptions: Array<AccountTypeOption>;
    accountTypesWithCurrency: Array<AccountTypeWithCurrency>;
    selectedAccountTypeId: number | '';
    selectedLeverage: number;
    needsLeverageSelection: boolean;
    isDemoAccount: boolean;
    deposit: string;
    depositError: string;
    isSubmitting: boolean;
    canSubmit: boolean;
    onAccountTypeChange: (value: number | '') => void;
    onLeverageChange: (value: number) => void;
    onDepositChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onDepositBlur: () => void;
    onSubmit: () => void;
    getButtonText: () => string;
}

export const CreateAccountContent = ({
    isLoading,
    accountTypeOptions,
    selectedAccountTypeId,
    selectedLeverage,
    needsLeverageSelection,
    isDemoAccount,
    deposit,
    depositError,
    isSubmitting,
    canSubmit,
    onAccountTypeChange,
    onLeverageChange,
    onDepositChange,
    onDepositBlur,
    onSubmit,
    getButtonText
}: CreateAccountContentProps) => {
    const { t } = useTranslation();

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
                    onChange={(e: SelectChangeEvent<number | ''>) => {
                        const newValue = e.target.value;

                        if (newValue === '') {
                            onAccountTypeChange('');

                            return;
                        }

                        const numericValue = typeof newValue === 'number'
                            ? newValue
                            : Number(newValue);

                        if (!isNaN(numericValue)) {
                            onAccountTypeChange(numericValue);
                        }
                    }}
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
                        onChange={(e: SelectChangeEvent<number>) => {
                            const newValue = typeof e.target.value === 'number'
                                ? e.target.value
                                : Number(e.target.value);
                            if (!isNaN(newValue)) {
                                onLeverageChange(newValue);
                            }
                        }}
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
                        onChange={onDepositChange}
                        onBlur={onDepositBlur}
                        error={depositError}
                        fullWidth
                    />
                </StyledDepositField>
            )}

            <Button
                variant="primary"
                fullWidth
                onClick={onSubmit}
                disabled={!canSubmit || isSubmitting}
            >
                {isSubmitting ? t('common.loading') : getButtonText()}
            </Button>
        </StyledForm>
    );
};
