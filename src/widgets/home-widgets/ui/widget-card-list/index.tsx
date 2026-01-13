import { StyledCard, StyledContent, StyledTitle, StyledSubtitle } from './styled';

interface WidgetCardListProps {
    name: string;
    subtitle: string;
}

export const WidgetCardList = ({ name, subtitle }: WidgetCardListProps) => (
    <StyledCard>
        <StyledContent>
            <StyledTitle variant="body1">
                {name}
            </StyledTitle>
            <StyledSubtitle variant="caption">
                {subtitle}
            </StyledSubtitle>
        </StyledContent>
    </StyledCard>
);
