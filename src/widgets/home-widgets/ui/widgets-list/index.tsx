import { FirstDepositWidget } from 'widgets/first-deposit';

import { useTranslation } from 'shared/lib/i18n';
import { useTheme } from 'shared/lib/theme/use-theme';

import { WidgetRenderer } from '../widget-renderer';

import type { WidgetItemConfig } from 'shared/lib/theme/types';

import { StyledContainer } from './styled';

const getVersionLabel = (version: string, lang: string): string => {
    const labels: Record<string, Record<string, string>> = {
        ru: {
            default: 'Вариант default',
            list: 'Вариант list',
            grid: 'Вариант grid',
            accordion: 'Вариант accordion'
        },
        en: {
            default: 'Version default',
            list: 'Version list',
            grid: 'Version grid',
            accordion: 'Version accordion'
        },
        pt: {
            default: 'Versão default',
            list: 'Versão list',
            grid: 'Versão grid',
            accordion: 'Versão accordion'
        }
    };

    return labels[lang]?.[version] || `Version ${version}`;
};

export const WidgetsList = () => {
    const { t, language } = useTranslation();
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
            {enabledWidgets.map((widget: WidgetItemConfig) => {
                const name = t(`widgets.${widget.key}.name`) || widget.key;
                const subtitle = getVersionLabel(widget.version, language);

                return (
                    <WidgetRenderer
                        key={widget.key}
                        widget={widget}
                        name={name}
                        subtitle={subtitle}
                    />
                );
            })}
        </StyledContainer>
    );
};
