import { WidgetCard } from './widget-card';

interface WidgetCardGridProps {
    name: string;
    subtitle: string;
}

export const WidgetCardGrid = ({ name, subtitle }: WidgetCardGridProps) => {
    return (
        <WidgetCard
            name={name}
            subtitle={subtitle}
        >
            <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="bg-gray-50 rounded p-2 text-center">
                    <div className="text-xs text-gray-500">Item 1</div>
                </div>
                <div className="bg-gray-50 rounded p-2 text-center">
                    <div className="text-xs text-gray-500">Item 2</div>
                </div>
            </div>
        </WidgetCard>
    );
};

