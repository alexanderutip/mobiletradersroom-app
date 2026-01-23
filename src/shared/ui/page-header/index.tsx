import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';

import { Logo } from '../logo';

import { StyledHeader, StyledBackButton } from './styled';

interface PageHeaderProps {
    onBack?: () => void;
    children?: React.ReactNode;
}

export const PageHeader = ({ onBack, children }: PageHeaderProps) => (
    <StyledHeader>
        {!!onBack && (
            <StyledBackButton onClick={onBack}>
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
