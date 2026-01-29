import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { Logo } from '../logo';

import { StyledHeader, StyledBackButton } from './styled';

interface PageHeaderProps {
    showBack?: boolean;
    onBack?: () => void;
    children?: React.ReactNode;
}

export const PageHeader = ({ showBack, onBack, children }: PageHeaderProps) => {
    const navigate = useNavigate();
    const showBackButton = showBack === true || onBack !== undefined;
    const handleBackClick = onBack ?? (() => navigate(-1));

    return (
        <StyledHeader>
            {showBackButton && (
                <StyledBackButton onClick={handleBackClick}>
                    <ArrowBackIcon />
                </StyledBackButton>
            )}
            <Logo
                width={40}
                height={40}
                alt="Company Logo"
            />
            {children}
        </StyledHeader>
    );
};
