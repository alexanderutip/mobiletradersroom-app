import { Add as AddIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { useTranslation } from 'shared/lib/i18n';

import { StyledHeader, StyledTitle, StyledAddButton } from './styled';

interface AccountsWidgetHeaderProps {
    onAddAccount?: () => void;
    canAddAccount?: boolean;
}

export const AccountsWidgetHeader = ({
    onAddAccount,
    canAddAccount = true
}: AccountsWidgetHeaderProps) => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const title = t('accounts.widget.title');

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
