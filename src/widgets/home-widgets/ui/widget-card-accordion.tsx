import { useState } from 'react';
import { WidgetCard } from './widget-card';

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
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full mt-2 flex items-center justify-between text-sm text-gray-600 hover:text-gray-900"
            >
                <span>{isExpanded ? 'Свернуть' : 'Развернуть'}</span>
                <span className={`transform transition-transform ${isExpanded ? 'rotate-180' : ''}`}>
                    ▼
                </span>
            </button>
            {isExpanded && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                        Дополнительный контент виджета
                    </p>
                </div>
            )}
        </WidgetCard>
    );
};

