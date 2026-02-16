import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { Logo } from '../logo';
import { PageTitle } from '../page-title';

import { StyledHeader, StyledHeaderLeft, StyledHeaderRight, StyledBackButton } from './styled';

interface PageHeaderProps {
    showBack?: boolean;
    title?: React.ReactNode;
    children?: React.ReactNode;
}

export const PageHeader = ({ showBack, title, children }: PageHeaderProps) => {
    const navigate = useNavigate();

    return (
        <StyledHeader>
            <StyledHeaderLeft>
                {showBack === true && (
                    <StyledBackButton onClick={() => navigate(-1)}>
                        <ArrowBackIcon />
                    </StyledBackButton>
                )}
                {!title && <Logo alt="Company Logo" />}
                {!!title && (
                    typeof title === 'string' ? <PageTitle>{title}</PageTitle> : title
                )}
            </StyledHeaderLeft>
            {children ? <StyledHeaderRight>{children}</StyledHeaderRight> : null}
        </StyledHeader>
    );
};
