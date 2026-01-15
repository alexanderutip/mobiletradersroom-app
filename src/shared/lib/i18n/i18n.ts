import { localStorage } from '../storage';

import { useLanguageStore, setI18nSync } from './language-store';
import enTranslations from './locales/en.json';
import ptTranslations from './locales/pt.json';
import ruTranslations from './locales/ru.json';

export type Language = 'ru' | 'en' | 'pt';

type TranslationKey = string;

interface Translations {
    [key: string]: string | Translations;
}

const translations: Record<Language, Translations> = {
    ru: ruTranslations,
    en: enTranslations,
    pt: ptTranslations
};

class I18nService {
    private currentLanguage: Language = 'ru';

    constructor() {
        this.init();
    }

    private init(): void {
        const savedLang = localStorage.get('lang');
        if (savedLang && (savedLang === 'ru' || savedLang === 'en' || savedLang === 'pt')) {
            this.currentLanguage = savedLang;
        } else {
            const [browserLang] = navigator.language.split('-');
            if (browserLang === 'en' || browserLang === 'pt') {
                this.currentLanguage = browserLang;
            } else {
                this.currentLanguage = 'ru';
            }
            localStorage.set('lang', this.currentLanguage);
        }
    }

    setLanguage(lang: Language): void {
        if (lang === 'ru' || lang === 'en' || lang === 'pt') {
            this.currentLanguage = lang;
            localStorage.set('lang', lang);
        }
    }

    getLanguage(): Language {
        return this.currentLanguage;
    }

    t(key: TranslationKey, language?: Language): string {
        const lang = language || this.currentLanguage;
        const keys = key.split('.');
        let value: string | Translations = translations[lang];

        for (const k of keys) {
            if (typeof value === 'object' && value !== null && k in value) {
                value = value[k];
            } else {
                return key;
            }
        }

        return typeof value === 'string' ? value : key;
    }
}

export const i18n = new I18nService();

setI18nSync(() => ({
    setLanguage: (lang: Language) => i18n.setLanguage(lang),
    getLanguage: () => i18n.getLanguage()
}));

export const useTranslation = () => {
    const language = useLanguageStore((state) => state.language);

    return {
        t: (key: TranslationKey) => i18n.t(key, language),
        language,
        setLanguage: (lang: Language) => {
            useLanguageStore.getState().setLanguage(lang);
        }
    };
};
