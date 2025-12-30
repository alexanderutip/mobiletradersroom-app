import { ReactNode } from 'react';

interface WidgetCardProps {
    name: string;
    subtitle: string;
    children?: ReactNode;
    className?: string;
}

export const WidgetCard = ({ name, subtitle, children, className = '' }: WidgetCardProps) => {
    return (
        <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-4 w-full ${className}`}>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {name}
            </h3>
            <p className="text-sm text-gray-600 mb-3">
                {subtitle}
            </p>
            {children && (
                <div>
                    {children}
                </div>
            )}
        </div>
    );
};

