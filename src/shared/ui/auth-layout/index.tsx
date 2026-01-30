import { AuthPageHeader } from 'shared/ui/auth-page-header';

import type { ReactNode } from 'react';

import { StyledAuthLayout, StyledAuthContent, StyledAuthContainer } from './styled';

interface AuthLayoutProps {
    children: ReactNode;
}

export const AuthLayout = ({ children }: AuthLayoutProps) => (
    <StyledAuthLayout>
        <AuthPageHeader />
        <StyledAuthContent>
            <StyledAuthContainer>
                {children}
            </StyledAuthContainer>
        </StyledAuthContent>
    </StyledAuthLayout>
);
