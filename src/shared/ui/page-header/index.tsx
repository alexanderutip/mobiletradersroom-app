import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { Logo } from '../logo';

import { StyledHeader, StyledHeaderLeft, StyledHeaderRight, StyledBackButton } from './styled';

interface PageHeaderProps {
    showBack?: boolean;
    showLogo?: boolean;
    children?: React.ReactNode;
}

export const PageHeader = ({ showBack, showLogo = true, children }: PageHeaderProps) => {
    const navigate = useNavigate();

    return (
        <StyledHeader>
            <StyledHeaderLeft>
                {showBack === true && (
                    <StyledBackButton onClick={() => navigate(-1)}>
                        <ArrowBackIcon />
                    </StyledBackButton>
                )}
                {showLogo && <Logo alt="Company Logo" />}
            </StyledHeaderLeft>
            {children ? <StyledHeaderRight>{children}</StyledHeaderRight> : null}
        </StyledHeader>
    );
};
