import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { Logo } from '../logo';

import { StyledHeader, StyledBackButton } from './styled';

interface PageHeaderProps {
    showBack?: boolean;
    children?: React.ReactNode;
}

export const PageHeader = ({ showBack, children }: PageHeaderProps) => {
    const navigate = useNavigate();

    return (
        <StyledHeader>
            {showBack === true && (
                <StyledBackButton onClick={() => navigate(-1)}>
                    <ArrowBackIcon />
                </StyledBackButton>
            )}
            {showBack !== true && (
                <Logo alt="Company Logo" />
            )}
            {children}
        </StyledHeader>
    );
};
