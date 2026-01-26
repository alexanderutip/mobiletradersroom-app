export type Language = 'ru' | 'en' | 'pt';

export type TranslationKey = string;

export interface Translations {
    [key: string]: string | Translations;
}

export interface LanguageState {
    language: Language;
    setLanguage: (lang: Language) => void;
}

export type I18nInstance = () => { setLanguage: (lang: Language) => void; getLanguage: () => Language };
