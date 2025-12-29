import type { ThemeColors, MenuConfig, MenuTranslation, WidgetConfig, WidgetTranslation } from './types';

class ThemeService {
    private colors: ThemeColors | null = null;
    private menuConfig: MenuConfig | null = null;
    private menuTranslations: Record<string, MenuTranslation> = {};
    private widgetConfig: WidgetConfig | null = null;
    private widgetTranslations: Record<string, WidgetTranslation> = {};
    private logoUrl: string | null = null;
    private themeLoaded = false;

    async loadTheme(): Promise<void> {
        if (this.themeLoaded) {
            return;
        }

        // Сначала загружаем дефолтную тему (она всегда существует)
        await this.loadDefaultTheme();

        // Затем пытаемся перезаписать данными из кастомной темы, если она существует
        await this.tryLoadCustomTheme();

        this.themeLoaded = true;
    }

    private async tryLoadCustomTheme(): Promise<void> {
        // Пробуем загрузить файлы кастомной темы через fetch (работает во время выполнения)
        // Это обходит проблему с import.meta.glob, который не видит файлы из theme/ на этапе сборки
        await Promise.all([
            this.loadCustomColors(),
            this.loadCustomMenu(),
            this.loadCustomLogo(),
            this.loadCustomMenuTranslations(),
            this.loadCustomWidgets(),
            this.loadCustomWidgetTranslations()
        ]);

        // Применение цветов к CSS переменным
        this.applyColorsToCSS();
    }

    private async loadCustomColors(): Promise<void> {
        try {
            const response = await fetch('/src/settings/theme/colors.json');
            if (response.ok) {
                const colors = await response.json() as ThemeColors;
                this.colors = colors;
            }
        } catch (error) {
            // Игнорируем ошибку, если файл не существует
        }
    }

    private async loadCustomMenu(): Promise<void> {
        try {
            const response = await fetch('/src/settings/theme/menu.json');
            if (response.ok) {
                const menuConfig = await response.json() as MenuConfig;
                this.menuConfig = menuConfig;
            }
        } catch (error) {
            // Игнорируем ошибку, если файл не существует
        }
    }

    private async loadCustomLogo(): Promise<void> {
        try {
            // Для SVG используем import.meta.glob, так как fetch не подходит для статических ресурсов
            const themeSvgFiles = import.meta.glob('../../settings/theme/images/logo.svg', { 
                eager: false,
                query: '?url',
                import: 'default'
            });
            const logoSvgKeys = Object.keys(themeSvgFiles);
            if (logoSvgKeys.length > 0) {
                const logoUrl = await themeSvgFiles[logoSvgKeys[0]]() as string;
                this.logoUrl = logoUrl;
            }
        } catch (error) {
            // Игнорируем ошибку, если файл не существует
        }
    }

    private async loadCustomMenuTranslations(): Promise<void> {
        const languages = ['ru', 'en', 'pt'];
        
        for (const lang of languages) {
            try {
                const response = await fetch(`/src/settings/theme/i18n/${lang}/menu.json`);
                if (response.ok) {
                    const translation = await response.json() as MenuTranslation;
                    this.menuTranslations[lang] = translation;
                }
            } catch (error) {
                // Игнорируем ошибку, если файл не существует
            }
        }
    }

    private async loadMenuTranslations(): Promise<void> {
        const languages = ['ru', 'en', 'pt'];
        
        // Используем eager импорт для дефолтных файлов (они всегда существуют)
        const translationFiles = import.meta.glob('../../settings/theme_example/i18n/*/menu.json', {
            eager: true,
            import: 'default'
        });

        const translationKeys = Object.keys(translationFiles);

        for (const lang of languages) {
            try {
                const translationKey = translationKeys.find((key) => 
                    key.includes(`/theme_example/i18n/${lang}/menu.json`)
                );
                if (translationKey) {
                    this.menuTranslations[lang] = translationFiles[translationKey] as MenuTranslation;
                }
            } catch (error) {
                console.error(`Failed to load default translation for ${lang}:`, error);
            }
        }
    }

    private async loadDefaultTheme(): Promise<void> {
        // Загрузка дефолтной темы из theme_example
        await this.loadDefaultColors();
        await this.loadDefaultMenu();
        await this.loadDefaultLogo();
        await this.loadDefaultTranslations();
        await this.loadDefaultWidgets();
        await this.loadDefaultWidgetTranslations();
        this.applyColorsToCSS();
    }

    private async loadDefaultColors(): Promise<void> {
        try {
            // Используем eager импорт для дефолтных файлов (они всегда существуют)
            const defaultJsonFiles = import.meta.glob('../../settings/theme_example/colors.json', {
                eager: true,
                import: 'default'
            });

            const colorsPath = Object.keys(defaultJsonFiles)[0];
            if (colorsPath) {
                this.colors = defaultJsonFiles[colorsPath] as ThemeColors;
            }
        } catch (error) {
            console.error('Failed to load default colors:', error);
        }
    }

    private async loadDefaultMenu(): Promise<void> {
        try {
            // Используем eager импорт для дефолтных файлов (они всегда существуют)
            const defaultJsonFiles = import.meta.glob('../../settings/theme_example/menu.json', {
                eager: true,
                import: 'default'
            });

            const menuPath = Object.keys(defaultJsonFiles)[0];
            if (menuPath) {
                this.menuConfig = defaultJsonFiles[menuPath] as MenuConfig;
                console.log('[Theme] Loaded default menu config:', this.menuConfig);
            }
        } catch (error) {
            console.error('Failed to load default menu:', error);
        }
    }

    private async loadDefaultLogo(): Promise<void> {
        try {
            // Используем eager импорт для дефолтных файлов (они всегда существуют)
            const defaultSvgFiles = import.meta.glob('../../settings/theme_example/images/logo.svg', {
                eager: true,
                query: '?url',
                import: 'default'
            });

            const logoPath = Object.keys(defaultSvgFiles)[0];
            if (logoPath) {
                this.logoUrl = defaultSvgFiles[logoPath] as string;
            }
        } catch (error) {
            console.error('Failed to load default logo:', error);
        }
    }

    private async loadDefaultTranslations(): Promise<void> {
        const languages = ['ru', 'en', 'pt'];

        try {
            // Используем eager импорт для дефолтных файлов (они всегда существуют)
            const translationFiles = import.meta.glob('../../settings/theme_example/i18n/*/menu.json', {
                eager: true,
                import: 'default'
            });

            for (const lang of languages) {
                try {
                    const translationPath = `../../settings/theme_example/i18n/${lang}/menu.json`;
                    const foundPath = Object.keys(translationFiles).find((path) => path.includes(`/${lang}/menu.json`));
                    if (foundPath) {
                        this.menuTranslations[lang] = translationFiles[foundPath] as MenuTranslation;
                    }
                } catch (error) {
                    console.error(`Failed to load default translation for ${lang}:`, error);
                }
            }
        } catch (error) {
            console.error('Failed to load default translations:', error);
        }
    }

    private applyColorsToCSS(): void {
        if (!this.colors) {
            return;
        }

        const root = document.documentElement;

        // Применение цветов как CSS переменных
        Object.entries(this.colors).forEach(([key, value]) => {
            if (typeof value === 'string') {
                root.style.setProperty(`--color-${key}`, value);
            } else if (value && typeof value === 'object') {
                Object.entries(value).forEach(([shade, color]) => {
                    root.style.setProperty(`--color-${key}-${shade}`, color as string);
                });
            }
        });
    }

    getColors(): ThemeColors | null {
        return this.colors;
    }

    getMenuConfig(): MenuConfig | null {
        return this.menuConfig;
    }

    getMenuTranslation(lang: string): MenuTranslation | null {
        return this.menuTranslations[lang] || null;
    }

    getLogoUrl(): string | null {
        return this.logoUrl;
    }

    private async loadCustomWidgets(): Promise<void> {
        try {
            const response = await fetch('/src/settings/theme/widgets.json');
            if (response.ok) {
                const widgetConfig = await response.json() as WidgetConfig;
                this.widgetConfig = widgetConfig;
            }
        } catch (error) {
            // Игнорируем ошибку, если файл не существует
        }
    }

    private async loadDefaultWidgets(): Promise<void> {
        try {
            // Используем eager импорт для дефолтных файлов (они всегда существуют)
            const defaultJsonFiles = import.meta.glob('../../settings/theme_example/widgets.json', {
                eager: true,
                import: 'default'
            });

            const widgetsPath = Object.keys(defaultJsonFiles)[0];
            if (widgetsPath) {
                this.widgetConfig = defaultJsonFiles[widgetsPath] as WidgetConfig;
            }
        } catch (error) {
            console.error('Failed to load default widgets:', error);
        }
    }

    private async loadCustomWidgetTranslations(): Promise<void> {
        const languages = ['ru', 'en', 'pt'];
        
        for (const lang of languages) {
            try {
                const response = await fetch(`/src/settings/theme/i18n/${lang}/widgets.json`);
                if (response.ok) {
                    const translation = await response.json() as WidgetTranslation;
                    this.widgetTranslations[lang] = translation;
                }
            } catch (error) {
                // Игнорируем ошибку, если файл не существует
            }
        }
    }

    private async loadDefaultWidgetTranslations(): Promise<void> {
        const languages = ['ru', 'en', 'pt'];

        try {
            // Используем eager импорт для дефолтных файлов (они всегда существуют)
            const translationFiles = import.meta.glob('../../settings/theme_example/i18n/*/widgets.json', {
                eager: true,
                import: 'default'
            });

            for (const lang of languages) {
                try {
                    const foundPath = Object.keys(translationFiles).find((path) => path.includes(`/${lang}/widgets.json`));
                    if (foundPath) {
                        this.widgetTranslations[lang] = translationFiles[foundPath] as WidgetTranslation;
                    }
                } catch (error) {
                    console.error(`Failed to load default widget translation for ${lang}:`, error);
                }
            }
        } catch (error) {
            console.error('Failed to load default widget translations:', error);
        }
    }

    getWidgetConfig(): WidgetConfig | null {
        return this.widgetConfig;
    }

    getWidgetTranslation(lang: string): WidgetTranslation | null {
        return this.widgetTranslations[lang] || null;
    }
}

export const themeService = new ThemeService();

