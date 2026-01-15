import { useLanguageStore } from 'shared/lib/i18n';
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
    const { language } = useLanguageStore();
    const theme = useTheme();
    const widgetConfig = theme.custom.widgets;
    const widgetTranslation = theme.custom.getWidgetTranslation(language);

    if (!widgetConfig || !widgetTranslation) {
        return null;
    }

    const enabledWidgets = widgetConfig
        .filter((widget: WidgetItemConfig) => widget.enable)
        .sort((a: WidgetItemConfig, b: WidgetItemConfig) => a.order - b.order);

    if (enabledWidgets.length === 0) {
        return null;
    }

    return (
        <StyledContainer>
            {enabledWidgets.map((widget: WidgetItemConfig) => {
                const widgetTranslationItem = widgetTranslation[widget.key];
                const name = widgetTranslationItem?.name || widget.key;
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
