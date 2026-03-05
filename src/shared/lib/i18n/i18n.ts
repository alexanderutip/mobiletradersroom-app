import accountsEn from '@constants/accounts/en.json';
import accountsPt from '@constants/accounts/pt.json';
import accountsRu from '@constants/accounts/ru.json';
import authEn from '@constants/auth/en.json';
import authPt from '@constants/auth/pt.json';
import authRu from '@constants/auth/ru.json';
import menuEn from '@constants/menu/en.json';
import menuPt from '@constants/menu/pt.json';
import menuRu from '@constants/menu/ru.json';
import profileEn from '@constants/profile/en.json';
import profilePt from '@constants/profile/pt.json';
import profileRu from '@constants/profile/ru.json';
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
    },
    profile: {
        ru: profileRu,
        en: profileEn,
        pt: profilePt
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

    private interpolate(text: string, params: Record<string, string>): string {
        return text.replace(/\{\{(\w+)\}\}/g, (_, name) => (name in params ? params[name] : `{{${name}}}`));
    }

    t(key: TranslationKey, language?: Language, interpolation?: Record<string, string>): string {
        const lang = language || this.currentLanguage;
        const keys = key.split('.');

        let value: string | undefined;

        if (keys.length >= MIN_KEYS_FOR_CONSTANTS) {
            const [prefix, ...restKeys] = keys;

            if (prefix && constants[prefix] && restKeys.length > 0) {
                value = this.getNestedValue(
                    constants[prefix][lang],
                    restKeys
                );
            }
        }

        if (value === undefined) {
            value = this.getNestedValue(translations[lang], keys);
        }

        const result = value || key;

        if (interpolation && Object.keys(interpolation).length > 0) {
            return this.interpolate(result, interpolation);
        }

        return result;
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
        t: (key: TranslationKey, interpolation?: Record<string, string>) =>
            i18n.t(key, language, interpolation),
        language,
        setLanguage: (lang: Language) => {
            useLanguageStore.getState().setLanguage(lang);
        }
    };
};
