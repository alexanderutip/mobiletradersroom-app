interface WidgetCardListProps {
    name: string;
    subtitle: string;
}

export const WidgetCardList = ({ name, subtitle }: WidgetCardListProps) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-3 w-full flex items-center justify-between">
            <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                    {name}
                </h3>
                <p className="text-xs text-gray-600">
                    {subtitle}
                </p>
            </div>
        </div>
    );
};

