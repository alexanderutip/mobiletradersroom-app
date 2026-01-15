import { MenuItem, FormControl } from '@mui/material';

import { useLanguageStore, useTranslation } from 'shared/lib/i18n';

import {
    StyledContainer,
    StyledLabel,
    StyledSelect
} from './styled';

const LANGUAGES = [
    { code: 'en' as const, label: 'English' },
    { code: 'ru' as const, label: 'Русский' },
    { code: 'pt' as const, label: 'Português' }
];

export const LanguageSelector = () => {
    const { language, setLanguage } = useLanguageStore();
    const { t } = useTranslation();

    return (
        <StyledContainer>
            <StyledLabel htmlFor="language-select">
                {t('language.english')} / {t('language.russian')} / {t('language.portuguese')}
            </StyledLabel>
            <FormControl size="small">
                <StyledSelect
                    id="language-select"
                    value={language}
                    onChange={(e) => {
                        const { value } = e.target;
                        const languageCode = LANGUAGES.find((lang) => lang.code === value)?.code;
                        if (languageCode) {
                            setLanguage(languageCode);
                        }
                    }}
                >
                    {LANGUAGES.map((lang) => (
                        <MenuItem
                            key={lang.code}
                            value={lang.code}
                        >
                            {lang.label}
                        </MenuItem>
                    ))}
                </StyledSelect>
            </FormControl>
        </StyledContainer>
    );
};
