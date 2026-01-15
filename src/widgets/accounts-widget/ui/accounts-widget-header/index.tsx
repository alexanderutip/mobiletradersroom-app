import { Add as AddIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';

import { WIDGET_TITLE_VARIANTS } from './constants';

import { StyledHeader, StyledTitle, StyledAddButton } from './styled';

interface AccountsWidgetHeaderProps {
    onAddAccount?: () => void;
    canAddAccount?: boolean;
    titleVariant?: number;
}

export const AccountsWidgetHeader = ({
    onAddAccount,
    canAddAccount = true,
    titleVariant = 0
}: AccountsWidgetHeaderProps) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const titleKey = WIDGET_TITLE_VARIANTS[titleVariant] || WIDGET_TITLE_VARIANTS[0];
    const title = t(titleKey);

    const handleTitleClick = () => {
        navigate('/accounts');
    };

    const handleAddClick = () => {
        if (onAddAccount) {
            onAddAccount();
        } else {
            // TODO: Переход на страницу открытия счета
            navigate('/accounts/create');
        }
    };

    return (
        <StyledHeader>
            <StyledTitle onClick={handleTitleClick}>
                {title}
            </StyledTitle>
            {canAddAccount && (
                <StyledAddButton
                    onClick={handleAddClick}
                    size="small"
                    aria-label={t('accounts.widget.addAccount')}
                >
                    <AddIcon fontSize="small" />
                </StyledAddButton>
            )}
        </StyledHeader>
    );
};
