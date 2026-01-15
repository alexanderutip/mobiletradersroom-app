import { Grid } from '@mui/material';

import { WidgetCard } from '../widget-card';

import { StyledGrid, StyledGridItem, StyledItemText } from './styled';

interface WidgetCardGridProps {
    name: string;
    subtitle: string;
}

export const WidgetCardGrid = ({ name, subtitle }: WidgetCardGridProps) => (
    <WidgetCard
        name={name}
        subtitle={subtitle}
    >
        <StyledGrid
            container
            spacing={1}
        >
            <Grid size={{ xs: 6 }}>
                <StyledGridItem>
                    <StyledItemText variant="caption">Item 1</StyledItemText>
                </StyledGridItem>
            </Grid>
            <Grid size={{ xs: 6 }}>
                <StyledGridItem>
                    <StyledItemText variant="caption">Item 2</StyledItemText>
                </StyledGridItem>
            </Grid>
        </StyledGrid>
    </WidgetCard>
);
