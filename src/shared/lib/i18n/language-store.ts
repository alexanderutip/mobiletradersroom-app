import { create } from 'zustand';

import { localStorage } from '../storage';

import type { Language, LanguageState, I18nInstance } from './types';

const getInitialLanguage = (): Language => {
    const savedLang = localStorage.get('lang');
    if (savedLang && (savedLang === 'ru' || savedLang === 'en' || savedLang === 'pt')) {
        return savedLang;
    }

    const [browserLang] = navigator.language.split('-');

    if (browserLang === 'en' || browserLang === 'pt') {
        return browserLang;
    }

    return 'ru';
};

let getI18nInstance: I18nInstance | null = null;

export const setI18nSync = (getInstance: I18nInstance): void => {
    getI18nInstance = getInstance;

    const store = useLanguageStore.getState();
    const i18nLang = getInstance().getLanguage();
    if (store.language !== i18nLang) {
        useLanguageStore.setState({ language: i18nLang });
    }
};

export const useLanguageStore = create<LanguageState>((set) => {
    const initialLang = getInitialLanguage();

    return {
        language: initialLang,
        setLanguage: (lang: Language) => {
            if (lang === 'ru' || lang === 'en' || lang === 'pt') {
                localStorage.set('lang', lang);
                set({ language: lang });

                if (getI18nInstance) {
                    getI18nInstance().setLanguage(lang);
                }
            }
        }
    };
});
