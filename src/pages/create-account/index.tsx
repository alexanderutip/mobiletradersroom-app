import { Snackbar, Alert } from '@mui/material';
import { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import { WIDGET_TITLE_VARIANTS } from 'widgets/accounts-widget/ui/accounts-widget-header/constants';
import { BottomNavigation } from 'widgets/bottom-navigation';

import {
    useAccountTypesQuery,
    useCreateAccountMutation,
    sortAccountTypes
} from 'entities/account';
import { DEFAULT_LEVERAGE } from 'entities/account/constants/leverages';

import { useTranslation } from 'shared/lib/i18n';
import { Logo } from 'shared/ui/logo';

import { TITLE_VARIANT, LEVERAGE_NOT_SET, LEVERAGE_MIN_VALUE } from './lib/constants';
import { formatAccountTypeOptions } from './lib/format-account-type-options';
import { getErrorMessage } from './lib/get-error-message';
import { getButtonText } from './lib/get-messages';
import { handleAccountTypeChange as handleAccountTypeChangeUtil } from './lib/handle-account-type-change';
import {
    handleDepositChange as handleDepositChangeUtil,
    handleDepositBlur as handleDepositBlurUtil,
    getDefaultDeposit
} from './lib/handle-deposit';
import { handleSubmit as handleSubmitUtil } from './lib/handle-submit';
import { CreateAccountContent } from './ui/create-account-content';

import {
    StyledPage,
    StyledContent,
    StyledHeader,
    StyledTitle
} from './styled';

export const CreateAccountPage = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const [selectedAccountTypeId, setSelectedAccountTypeId] = useState<number | ''>('');
    const [selectedLeverage, setSelectedLeverage] = useState<number>(DEFAULT_LEVERAGE);
    const [deposit, setDeposit] = useState<string>(getDefaultDeposit());
    const [depositError, setDepositError] = useState<string>('');
    const [notification, setNotification] = useState<{ message: string; severity: 'success' | 'error' } | null>(null);

    const {
        data: accountTypes = [],
        isLoading: isLoadingTypes,
        isError: isErrorTypes,
        error: errorTypes
    } = useAccountTypesQuery();
    const createAccountMutation = useCreateAccountMutation();

    const titleKey = WIDGET_TITLE_VARIANTS[TITLE_VARIANT] || WIDGET_TITLE_VARIANTS[0];
    const pageTitle = t(titleKey);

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
    }, [setDeposit, setDepositError]);

    const handleDepositBlur = useCallback(() => {
        handleDepositBlurUtil(deposit, t('accounts.create.depositRequired'), setDepositError);
    }, [deposit, t, setDepositError]);

    const handleAccountTypeChange = useCallback((value: number | '') => {
        handleAccountTypeChangeUtil({
            value,
            accountTypes: accountTypesWithCurrency,
            setSelectedAccountTypeId,
            setDeposit,
            setDepositError
        });
    }, [accountTypesWithCurrency, setSelectedAccountTypeId, setDeposit, setDepositError]);

    const handleLeverageChange = useCallback((value: number) => {
        setSelectedLeverage(value);
    }, [setSelectedLeverage]);

    const getButtonTextHandler = useCallback(() => getButtonText({ pageTitle, t }), [pageTitle, t]);

    const handleSubmit = useCallback(async () => {
        await handleSubmitUtil({
            selectedAccountTypeId,
            isDemoAccount,
            deposit,
            selectedAccountType,
            selectedLeverage,
            mutateAsync: createAccountMutation.mutateAsync,
            setDepositError,
            setNotification,
            navigate,
            pageTitle,
            t,
            depositRequiredMessage: t('accounts.create.depositRequired')
        });
    }, [
        selectedAccountTypeId,
        isDemoAccount,
        deposit,
        selectedAccountType,
        selectedLeverage,
        createAccountMutation.mutateAsync,
        setDepositError,
        setNotification,
        navigate,
        pageTitle,
        t
    ]);

    const isLoading = isLoadingTypes;
    const isSubmitting = createAccountMutation.isPending;
    const canSubmit = selectedAccountTypeId !== '' && (!isDemoAccount || !depositError);
    const hasError = isErrorTypes;
    const errorMessage = getErrorMessage(isErrorTypes, errorTypes);

    if (hasError && !isLoading) {
        return (
            <StyledPage>
                <StyledContent>
                    <StyledHeader>
                        <Logo
                            width={40}
                            height={40}
                            alt="Company Logo"
                        />
                        <StyledTitle variant="h4">
                            {pageTitle}
                        </StyledTitle>
                    </StyledHeader>
                    <Alert severity="error">
                        {errorMessage || t('accounts.create.loadError')}
                    </Alert>
                </StyledContent>
                <BottomNavigation />
            </StyledPage>
        );
    }

    return (
        <StyledPage>
            <StyledContent>
                <StyledHeader>
                    <Logo
                        width={40}
                        height={40}
                        alt="Company Logo"
                    />
                    <StyledTitle variant="h4">
                        {pageTitle}
                    </StyledTitle>
                </StyledHeader>

                <CreateAccountContent
                    isLoading={isLoading}
                    accountTypeOptions={accountTypeOptions}
                    accountTypesWithCurrency={accountTypesWithCurrency}
                    selectedAccountTypeId={selectedAccountTypeId}
                    selectedLeverage={selectedLeverage}
                    needsLeverageSelection={needsLeverageSelection}
                    isDemoAccount={isDemoAccount}
                    deposit={deposit}
                    depositError={depositError}
                    isSubmitting={isSubmitting}
                    canSubmit={canSubmit}
                    onAccountTypeChange={handleAccountTypeChange}
                    onLeverageChange={handleLeverageChange}
                    onDepositChange={handleDepositChange}
                    onDepositBlur={handleDepositBlur}
                    onSubmit={handleSubmit}
                    getButtonText={getButtonTextHandler}
                />
            </StyledContent>

            {!!notification && (
                <Snackbar
                    open
                    autoHideDuration={3000}
                    onClose={() => setNotification(null)}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert
                        onClose={() => setNotification(null)}
                        severity={notification.severity}
                        sx={{ width: '100%' }}
                    >
                        {notification.message}
                    </Alert>
                </Snackbar>
            )}
            <BottomNavigation />
        </StyledPage>
    );
};
