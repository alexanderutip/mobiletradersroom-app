import { ReactNode } from 'react';

import { StyledPage, StyledContent } from './styled';

interface PageLayoutProps {
    children: ReactNode;
}

interface PageProps {
    children: ReactNode;
}

interface ContentProps {
    children: ReactNode;
}

export const Page = ({ children }: PageProps) => (
    <StyledPage>
        {children}
    </StyledPage>
);

export const Content = ({ children }: ContentProps) => (
    <StyledContent>
        {children}
    </StyledContent>
);

export const PageLayout = ({ children }: PageLayoutProps) => (
    <StyledPage>
        <StyledContent>
            {children}
        </StyledContent>
    </StyledPage>
);
