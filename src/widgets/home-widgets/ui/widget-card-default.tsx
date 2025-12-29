import { WidgetCard } from './widget-card';

interface WidgetCardDefaultProps {
    name: string;
    subtitle: string;
}

export const WidgetCardDefault = ({ name, subtitle }: WidgetCardDefaultProps) => {
    return (
        <WidgetCard
            name={name}
            subtitle={subtitle}
        />
    );
};

