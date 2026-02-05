import { FirstDepositWidget } from 'widgets/first-deposit';

import { useTheme } from 'shared/lib/theme/use-theme';

import { WidgetRenderer } from '../widget-renderer';

import type { WidgetItemConfig } from 'shared/lib/theme/types';

import { StyledContainer } from './styled';

export const WidgetsList = () => {
    const theme = useTheme();
    const widgetConfig = theme.custom.widgets;

    const enabledWidgets = widgetConfig
        ? widgetConfig
            .filter((widget: WidgetItemConfig) => widget.enable)
            .sort((a: WidgetItemConfig, b: WidgetItemConfig) => a.order - b.order)
        : [];

    return (
        <StyledContainer>
            <FirstDepositWidget />
            {enabledWidgets.map((widget: WidgetItemConfig) => (
                <WidgetRenderer
                    key={widget.key}
                    widget={widget}
                />
            ))}
        </StyledContainer>
    );
};
