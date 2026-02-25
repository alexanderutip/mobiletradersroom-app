import { useEffect, useMemo, useRef, useState } from 'react';

import { useCountriesQuery, type Country } from 'entities/country';

import { SUGGESTIONS_CONTAINER_DATA_ATTR } from 'shared/constants';

import {
    COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS,
    COUNTRY_SUGGESTIONS_SELECTOR
} from '../constants';
import { findCountryByCode, findCountryByInput, formatPhoneCode } from '../lib/country-field-helpers';
import { filterCountrySuggestions } from '../lib/filter-country-suggestions';
import { registrationCountryValidation } from '../lib/registration-country-validation';
import { shouldCloseSuggestions } from '../lib/suggestions-close-on-blur';

import { useRegistrationCountryDetection } from './use-registration-country-detection';

import type { RegistrationFormData } from '../ui/registration-form/types';
import type { UseFormClearErrors } from 'react-hook-form';

export interface UseRegistrationCountryFieldParams {
    setValue: (name: 'country' | 'phone', value: string) => void;
    clearErrors: UseFormClearErrors<RegistrationFormData>;
}

export function useRegistrationCountryField({
    setValue,
    clearErrors
}: UseRegistrationCountryFieldParams) {
    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [countrySearchQuery, setCountrySearchQuery] = useState('');
    const [showCountrySuggestions, setShowCountrySuggestions] = useState(false);
    const countrySuggestionsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const countryContainerRef = useRef<HTMLDivElement>(null);
    const initialCountrySetRef = useRef(false);
    const countryBlurredRef = useRef(false);

    const { data: allCountries } = useCountriesQuery();
    const { detectedCountryCode, isDetectingCountry } = useRegistrationCountryDetection();

    const filteredSuggestions = useMemo(
        () => (allCountries
            ? filterCountrySuggestions(allCountries, countrySearchQuery)
            : []),
        [allCountries, countrySearchQuery]
    );

    useEffect(() => {
        if (
            !initialCountrySetRef.current
            && detectedCountryCode
            && allCountries
            && allCountries.length > 0
        ) {
            const matched = findCountryByCode(allCountries, detectedCountryCode);

            if (matched) {
                initialCountrySetRef.current = true;
                setSelectedCountry(matched);
            }
        }

        if (selectedCountry) {
            setValue('phone', formatPhoneCode(selectedCountry.phoneCode));
            setValue('country', selectedCountry.name);
            setShowCountrySuggestions(false);
            setCountrySearchQuery('');
            clearErrors('country');
        }
    }, [detectedCountryCode, allCountries, selectedCountry, setValue, clearErrors]);

    useEffect(() => {
        registrationCountryValidation.getShouldValidateOnBlur = () => {
            const value = countryBlurredRef.current;
            countryBlurredRef.current = false;

            return value;
        };
        registrationCountryValidation.validateCountryValue = (value) => {
            const trimmed = value.trim();
            if (trimmed === '') {
                return true;
            }
            if (!allCountries || allCountries.length === 0) {
                return true;
            }

            return Boolean(findCountryByInput(allCountries, trimmed));
        };
    }, [allCountries]);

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

            if (countrySuggestionsTimeoutRef.current) {
                clearTimeout(countrySuggestionsTimeoutRef.current);
                countrySuggestionsTimeoutRef.current = null;
            }
        };
    }, []);

    const handleCountryChange = (value: string) => {
        setSelectedCountry(null);
        setCountrySearchQuery(value);
        setShowCountrySuggestions(true);
        clearErrors('country');

        if (value === '') {
            setValue('phone', '');
        }
    };

    const handleCountryBlur = (value: string, blurEvent: FocusEvent) => {
        countryBlurredRef.current = true;

        const trimmed = value.trim();

        if (allCountries && allCountries.length > 0) {
            if (trimmed === '') {
                clearErrors('country');
            } else {
                const matched = findCountryByInput(allCountries, trimmed);

                if (matched) {
                    setSelectedCountry(matched);
                    clearErrors('country');
                }
            }
        }

        if (countrySuggestionsTimeoutRef.current) {
            clearTimeout(countrySuggestionsTimeoutRef.current);
            countrySuggestionsTimeoutRef.current = null;
        }

        countrySuggestionsTimeoutRef.current = setTimeout(() => {
            if (shouldCloseSuggestions(
                countryContainerRef,
                blurEvent.relatedTarget,
                COUNTRY_SUGGESTIONS_SELECTOR
            )) {
                setShowCountrySuggestions(false);
            }

            countrySuggestionsTimeoutRef.current = null;
        }, COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS);
    };

    return {
        selectedCountry,
        showCountrySuggestions,
        setShowCountrySuggestions,
        countryContainerRef,
        filteredSuggestions,
        isDetectingCountry,
        setSelectedCountry,
        handleCountryChange,
        handleCountryBlur
    };
}
