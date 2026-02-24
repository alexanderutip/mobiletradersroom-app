import { AuthPageHeader, type AuthHeaderVariant } from 'shared/ui/auth-page-header';

import type { ReactNode } from 'react';

import { StyledAuthLayout, StyledAuthContent, StyledAuthContainer } from './styled';

interface AuthLayoutProps {
    children: ReactNode;
    variant?: AuthHeaderVariant;
    showHeader?: boolean;
}

export const AuthLayout = ({ children, variant = 'login', showHeader = true }: AuthLayoutProps) => (
    <StyledAuthLayout>
        {showHeader && <AuthPageHeader variant={variant} />}
        <StyledAuthContent $hasHeader={showHeader}>
            <StyledAuthContainer>
                {children}
            </StyledAuthContainer>
        </StyledAuthContent>
    </StyledAuthLayout>
);
