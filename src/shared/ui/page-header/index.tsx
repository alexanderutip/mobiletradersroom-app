import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

import { Logo } from '../logo';
import { PageTitle } from '../page-title';

import { StyledHeader, StyledHeaderLeft, StyledHeaderCenter, StyledHeaderRight, StyledBackButton } from './styled';

interface PageHeaderProps {
    showBack?: boolean;
    showLogo?: boolean;
    title?: React.ReactNode;
    children?: React.ReactNode;
}

export const PageHeader = ({ showBack, showLogo, title, children }: PageHeaderProps) => {
    const navigate = useNavigate();

    return (
        <StyledHeader>
            <StyledHeaderLeft>
                {showBack === true && (
                    <StyledBackButton onClick={() => navigate(-1)}>
                        <ArrowBackIcon />
                    </StyledBackButton>
                )}
            </StyledHeaderLeft>
            <StyledHeaderCenter $alignLeft={!showBack && !children}>
                {!!showLogo && <Logo alt="Company Logo" />}
                {!!title && (
                    typeof title === 'string' ? <PageTitle>{title}</PageTitle> : title
                )}
            </StyledHeaderCenter>
            {children ? <StyledHeaderRight>{children}</StyledHeaderRight> : null}
        </StyledHeader>
    );
};
