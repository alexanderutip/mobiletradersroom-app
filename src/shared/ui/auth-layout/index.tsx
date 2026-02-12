import { AuthPageHeader, type AuthHeaderVariant } from 'shared/ui/auth-page-header';

import type { ReactNode } from 'react';

import { StyledAuthLayout, StyledAuthContent, StyledAuthContainer } from './styled';

interface AuthLayoutProps {
    children: ReactNode;
    variant?: AuthHeaderVariant;
}

export const AuthLayout = ({ children, variant = 'login' }: AuthLayoutProps) => (
    <StyledAuthLayout>
        <AuthPageHeader variant={variant} />
        <StyledAuthContent>
            <StyledAuthContainer>
                {children}
            </StyledAuthContainer>
        </StyledAuthContent>
    </StyledAuthLayout>
);
