import { useEffect, useState } from 'react';
import { themeService } from 'shared/lib/theme';
import { useLanguageStore } from 'shared/lib/i18n';
import type { WidgetConfig, WidgetTranslation } from 'shared/lib/theme/types';
import { WidgetRenderer } from './widget-renderer';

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
    const [widgetConfig, setWidgetConfig] = useState<WidgetConfig | null>(null);
    const [widgetTranslation, setWidgetTranslation] = useState<WidgetTranslation | null>(null);

    useEffect(() => {
        const loadWidgets = async () => {
            await themeService.loadTheme();
            const config = themeService.getWidgetConfig();
            const translation = themeService.getWidgetTranslation(language);
            setWidgetConfig(config);
            setWidgetTranslation(translation);
        };

        loadWidgets();
    }, [language]);

    if (!widgetConfig || !widgetTranslation) {
        return null;
    }

    const enabledWidgets = widgetConfig
        .filter((widget) => widget.enable)
        .sort((a, b) => a.order - b.order);

    if (enabledWidgets.length === 0) {
        return null;
    }

    return (
        <div className="space-y-4">
            {enabledWidgets.map((widget) => {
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
        </div>
    );
};

