import { useLanguageStore, useTranslation } from 'shared/lib/i18n';

const LANGUAGES = [
    { code: 'en' as const, label: 'English' },
    { code: 'ru' as const, label: 'Русский' },
    { code: 'pt' as const, label: 'Português' }
];

export const LanguageSelector = () => {
    const { language, setLanguage } = useLanguageStore();
    const { t } = useTranslation();

    return (
        <div className="flex items-center gap-2">
            <label
                htmlFor="language-select"
                className="text-sm text-gray-700"
            >
                {t('language.english')} / {t('language.russian')} / {t('language.portuguese')}
            </label>
            <select
                id="language-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'ru' | 'en' | 'pt')}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                {LANGUAGES.map((lang) => (
                    <option
                        key={lang.code}
                        value={lang.code}
                    >
                        {lang.label}
                    </option>
                ))}
            </select>
        </div>
    );
};
