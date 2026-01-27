import accountsEn from '@constants/accounts/en.json';
import accountsPt from '@constants/accounts/pt.json';
import accountsRu from '@constants/accounts/ru.json';
import authEn from '@constants/auth/en.json';
import authPt from '@constants/auth/pt.json';
import authRu from '@constants/auth/ru.json';
import menuEn from '@constants/menu/en.json';
import menuPt from '@constants/menu/pt.json';
import menuRu from '@constants/menu/ru.json';
import enTranslations from '@locales/en.json';
import ptTranslations from '@locales/pt.json';
import ruTranslations from '@locales/ru.json';

import { localStorage } from '../storage';

import { useLanguageStore, setI18nSync } from './language-store';

import type { Language, TranslationKey, Translations } from './types';

const MIN_KEYS_FOR_CONSTANTS = 2;

const translations: Record<Language, Translations> = {
    ru: ruTranslations,
    en: enTranslations,
    pt: ptTranslations
};

const constants: Record<string, Record<Language, Translations>> = {
    accounts: {
        ru: accountsRu,
        en: accountsEn,
        pt: accountsPt
    },
    menu: {
        ru: menuRu,
        en: menuEn,
        pt: menuPt
    },
    auth: {
        ru: authRu,
        en: authEn,
        pt: authPt
    }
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

    private getNestedValue(
        obj: Translations,
        keys: Array<string>
    ): string | undefined {
        let value: string | Translations = obj;

        for (const k of keys) {
            if (typeof value === 'object' && value !== null && k in value) {
                value = value[k];
            } else {
                return undefined;
            }
        }

        return typeof value === 'string' ? value : undefined;
    }

    t(key: TranslationKey, language?: Language): string {
        const lang = language || this.currentLanguage;
        const keys = key.split('.');

        if (keys.length >= MIN_KEYS_FOR_CONSTANTS) {
            const [prefix, ...restKeys] = keys;

            if (prefix && constants[prefix] && restKeys.length > 0) {
                const constantValue = this.getNestedValue(
                    constants[prefix][lang],
                    restKeys
                );

                if (constantValue) {
                    return constantValue;
                }
            }
        }

        const value = this.getNestedValue(translations[lang], keys);

        return value || key;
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
