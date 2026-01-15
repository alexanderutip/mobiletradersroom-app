import { AccountsWidget } from 'widgets/accounts-widget';

import { WidgetCardAccordion } from '../widget-card-accordion';
import { WidgetCardDefault } from '../widget-card-default';
import { WidgetCardGrid } from '../widget-card-grid';
import { WidgetCardList } from '../widget-card-list';

import type { WidgetItemConfig } from 'shared/lib/theme/types';

interface WidgetRendererProps {
    widget: WidgetItemConfig;
    name: string;
    subtitle: string;
}

export const WidgetRenderer = ({ widget, name, subtitle }: WidgetRendererProps) => {
    if (widget.key === 'accounts') {
        return <AccountsWidget />;
    }

    switch (widget.version) {
        case 'list':
            return (
                <WidgetCardList
                    name={name}
                    subtitle={subtitle}
                />
            );
        case 'grid':
            return (
                <WidgetCardGrid
                    name={name}
                    subtitle={subtitle}
                />
            );
        case 'accordion':
            return (
                <WidgetCardAccordion
                    name={name}
                    subtitle={subtitle}
                />
            );
        case 'default':
        default:
            return (
                <WidgetCardDefault
                    name={name}
                    subtitle={subtitle}
                />
            );
    }
};
