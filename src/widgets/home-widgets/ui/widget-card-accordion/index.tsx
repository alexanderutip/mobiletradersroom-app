import { useState } from 'react';

import { WidgetCard } from '../widget-card';

import { StyledButton, StyledIcon, StyledContent, StyledContentText } from './styled';

interface WidgetCardAccordionProps {
    name: string;
    subtitle: string;
}

export const WidgetCardAccordion = ({ name, subtitle }: WidgetCardAccordionProps) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <WidgetCard
            name={name}
            subtitle={subtitle}
        >
            <StyledButton
                onClick={() => setIsExpanded(!isExpanded)}
            >
                <span>{isExpanded ? 'Свернуть' : 'Развернуть'}</span>
                <StyledIcon isExpanded={isExpanded}>
                    ▼
                </StyledIcon>
            </StyledButton>
            {isExpanded && (
                <StyledContent>
                    <StyledContentText variant="body2">
                        Дополнительный контент виджета
                    </StyledContentText>
                </StyledContent>
            )}
        </WidgetCard>
    );
};
