interface GetMessagesParams {
    pageTitle: string;
    t: (key: string) => string;
}

export const getButtonText = ({ pageTitle, t }: GetMessagesParams): string => {
    if (pageTitle === t('accounts.widget.title.variant1')) {
        return t('accounts.create.openButton');
    }
    if (pageTitle === t('accounts.widget.title.variant2')) {
        return t('accounts.create.createButton');
    }

    return t('accounts.create.createButton');
};

export const getSuccessMessage = ({ pageTitle, t }: GetMessagesParams): string => {
    if (pageTitle === t('accounts.widget.title.variant1')) {
        return t('accounts.create.accountOpenedSuccess');
    }

    return t('accounts.create.accountCreatedSuccess');
};

export const getCreateErrorMessage = ({ pageTitle, t }: GetMessagesParams): string => {
    if (pageTitle === t('accounts.widget.title.variant1')) {
        return t('accounts.create.accountOpenFailed');
    }

    return t('accounts.create.accountCreateFailed');
};
