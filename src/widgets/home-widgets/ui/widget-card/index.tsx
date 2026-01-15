import { Box } from '@mui/material';
import { ReactNode } from 'react';

import { StyledCard, StyledTitle, StyledSubtitle } from './styled';

interface WidgetCardProps {
    name: string;
    subtitle: string;
    children?: ReactNode;
    className?: string;
}

export const WidgetCard = ({ name, subtitle, children, className }: WidgetCardProps) => (
    <StyledCard className={className}>
        <StyledTitle variant="h6">
            {name}
        </StyledTitle>
        <StyledSubtitle variant="body2">
            {subtitle}
        </StyledSubtitle>
        {!!children && (
            <Box>
                {children}
            </Box>
        )}
    </StyledCard>
);
