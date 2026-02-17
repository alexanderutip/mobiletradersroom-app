import { useEffect, useMemo, useState, useRef } from 'react';

import { useCountriesQuery, type Country } from 'entities/country';

import { SUGGESTIONS_CONTAINER_DATA_ATTR } from 'shared/constants';
import { configService } from 'shared/lib/config';

import { COUNTRY_SUGGESTIONS_CLASS, COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS } from '../constants';
import { findCountryByCode, findCountryByInput, formatPhoneCode } from '../lib/country-field-helpers';
import { filterCountrySuggestions } from '../lib/filter-country-suggestions';
import { shouldCloseSuggestionsAfterBlur } from '../lib/suggestions-close-on-blur';

import { useRegistrationCountryDetection } from './use-registration-country-detection';

import type { UseFormClearErrors, UseFormSetError } from 'react-hook-form';

export interface UseRegistrationCountryFieldParams<T extends { country: string; phone: string }> {
    setValue: (name: 'country' | 'phone', value: string) => void;
    setError: UseFormSetError<T>;
    clearErrors: UseFormClearErrors<T>;
    phone: string;
}

export function useRegistrationCountryField<T extends { country: string; phone: string }>({
    setValue,
    setError,
    clearErrors,
    phone
}: UseRegistrationCountryFieldParams<T>) {
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [countrySearchQuery, setCountrySearchQuery] = useState('');
    const [showCountrySuggestions, setShowCountrySuggestions] = useState(false);
    const countrySuggestionsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const countryContainerRef = useRef<HTMLDivElement>(null);
    const initialCountrySetRef = useRef(false);

    const { data: allCountries } = useCountriesQuery();
    const { detectedCountryCode, isDetectingCountry } = useRegistrationCountryDetection();

    const blockAccessConfig = configService.getBlockAccessByCountries();
    const { blockReg } = blockAccessConfig;
    const blockedCountries = blockAccessConfig.countries;

    const filteredSuggestions = useMemo(() => {
        if (!allCountries) {
            return [];
        }

        return filterCountrySuggestions(
            allCountries,
            countrySearchQuery,
            blockReg,
            blockedCountries
        );
    }, [allCountries, countrySearchQuery, blockReg, blockedCountries]);

    useEffect(() => {
        if (
            initialCountrySetRef.current
            || !detectedCountryCode
            || !allCountries
            || allCountries.length === 0
        ) {
            return;
        }

        const matched = findCountryByCode(allCountries, detectedCountryCode);

        if (matched) {
            initialCountrySetRef.current = true;
            setSelectedCountry(matched);
            setValue('country', matched.name);
            setValue('phone', formatPhoneCode(matched.phoneCode));
        }
    }, [detectedCountryCode, allCountries, setValue]);

    useEffect(() => {
        if (selectedCountry) {
            setValue('phone', formatPhoneCode(selectedCountry.phoneCode));
            setValue('country', selectedCountry.name);
            setShowCountrySuggestions(false);
            setCountrySearchQuery('');
        }
    }, [selectedCountry, setValue]);

    useEffect(() => () => {
        if (countrySuggestionsTimeoutRef.current) {
            clearTimeout(countrySuggestionsTimeoutRef.current);
            countrySuggestionsTimeoutRef.current = null;
        }
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const { target } = event;

            if (target instanceof Element && target.closest(`[${SUGGESTIONS_CONTAINER_DATA_ATTR}]`)) {
                return;
            }

            setShowCountrySuggestions(false);
        };

        document.addEventListener('mousedown', handleClickOutside, true);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside, true);
        };
    }, []);

    const handleCountrySelect = (countryItem: Country) => {
        setSelectedCountry(countryItem);
    };

    const handleCountryChange = (value: string) => {
        const previousCountryCode = selectedCountry?.code;
        setSelectedCountry(null);
        setCountrySearchQuery(value);
        setShowCountrySuggestions(true);
        clearErrors('country');

        if (value === '') {
            setValue('phone', '');
        } else if (previousCountryCode && value !== selectedCountry?.name) {
            const phoneWasFilled = phone.trim().length > 0;
            if (!phoneWasFilled) {
                setValue('phone', '');
            }
        }
    };

    const handleCountryBlur = (value: string) => {
        const trimmed = value.trim();

        if (!allCountries || allCountries.length === 0) {
            return;
        }

        if (trimmed === '') {
            clearErrors('country');

            return;
        }

        const matched = findCountryByInput(allCountries, trimmed);

        if (matched) {
            setSelectedCountry(matched);
            setValue('country', matched.name);
            setValue('phone', formatPhoneCode(matched.phoneCode));
            clearErrors('country');
        } else {
            setError('country', { type: 'manual', message: 'auth.chooseCountryFromList' });
        }
    };

    const handleCountryInputBlur = (value: string, blurEvent: FocusEvent) => {
        handleCountryBlur(value);

        if (countrySuggestionsTimeoutRef.current) {
            clearTimeout(countrySuggestionsTimeoutRef.current);
            countrySuggestionsTimeoutRef.current = null;
        }

        const suggestionsSelector = `.${COUNTRY_SUGGESTIONS_CLASS}`;

        countrySuggestionsTimeoutRef.current = setTimeout(() => {
            if (shouldCloseSuggestionsAfterBlur(
                countryContainerRef,
                blurEvent.relatedTarget,
                suggestionsSelector
            )) {
                setShowCountrySuggestions(false);
            }

            countrySuggestionsTimeoutRef.current = null;
        }, COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS);
    };

    return {
        selectedCountry,
        countrySearchQuery,
        showCountrySuggestions,
        setShowCountrySuggestions,
        setCountrySearchQuery,
        countryContainerRef,
        countrySuggestionsTimeoutRef,
        filteredSuggestions,
        allCountries,
        isDetectingCountry,
        handleCountrySelect,
        handleCountryChange,
        handleCountryBlur,
        handleCountryInputBlur
    };
}
