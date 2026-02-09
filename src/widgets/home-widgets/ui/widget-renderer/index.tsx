import { AccountsWidget } from 'widgets/accounts-widget';

import type { WidgetItemConfig } from 'shared/lib/theme/types';

interface WidgetRendererProps {
    widget: WidgetItemConfig;
}

export const WidgetRenderer = ({ widget }: WidgetRendererProps) => {
    if (widget.key === 'accounts') {
        return <AccountsWidget />;
    }

    return null;
};
