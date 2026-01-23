import { TypographyProps } from '@mui/material';

import { StyledTitle } from './styled';

interface PageTitleProps extends Omit<TypographyProps, 'variant'> {
    children: React.ReactNode;
    withMargin?: boolean;
}

export const PageTitle = ({ children, withMargin = false, ...props }: PageTitleProps) => (
    <StyledTitle
        variant="h4"
        withMargin={withMargin}
        {...props}
    >
        {children}
    </StyledTitle>
);
