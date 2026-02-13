import { AuthPageHeader } from 'shared/ui/auth-page-header';

import type { ReactNode } from 'react';

import { StyledAuthLayout, StyledAuthContent, StyledAuthContainer } from './styled';

interface AuthLayoutProps {
    children: ReactNode;
    showLogo?: boolean;
}

export const AuthLayout = ({ children, showLogo = false }: AuthLayoutProps) => (
    <StyledAuthLayout>
        <AuthPageHeader showLogo={showLogo} />
        <StyledAuthContent>
            <StyledAuthContainer>
                {children}
            </StyledAuthContainer>
        </StyledAuthContent>
    </StyledAuthLayout>
);
