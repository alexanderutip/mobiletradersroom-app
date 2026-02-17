import { useEffect } from 'react';
import { Controller, type Control, type UseFormClearErrors, type UseFormSetError } from 'react-hook-form';

import { SUGGESTIONS_CONTAINER_DATA_ATTR } from 'shared/constants';
import { useTranslation } from 'shared/lib/i18n';
import { Input } from 'shared/ui';

import { COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS } from '../../../constants';
import { useRegistrationCountryField } from '../../../model/use-registration-country-field';

import type { RegistrationFormData } from '../types';
import type { Country } from 'entities/country';

import {
    StyledCountryContainer,
    StyledSuggestions,
    StyledSuggestionButton
} from '../styled';

export interface RegistrationCountryFieldProps {
    control: Control<RegistrationFormData>;
    setValue: (name: 'country' | 'phone', value: string) => void;
    setError: UseFormSetError<RegistrationFormData>;
    clearErrors: UseFormClearErrors<RegistrationFormData>;
    phone: string;
    onSelectedCountryChange?: (country: Country | null) => void;
}

export const RegistrationCountryField = ({
    control,
    setValue,
    setError,
    clearErrors,
    phone,
    onSelectedCountryChange
}: RegistrationCountryFieldProps) => {
    const { t } = useTranslation();

    const {
        selectedCountry,
        showCountrySuggestions,
        setShowCountrySuggestions,
        countryContainerRef,
        countrySuggestionsTimeoutRef,
        filteredSuggestions,
        isDetectingCountry,
        handleCountrySelect,
        handleCountryChange,
        handleCountryBlur
    } = useRegistrationCountryField({
        setValue,
        setError,
        clearErrors,
        phone
    });

    useEffect(() => {
        onSelectedCountryChange?.(selectedCountry);
    }, [selectedCountry, onSelectedCountryChange]);

    return (
        <StyledCountryContainer
            ref={countryContainerRef}
            {...{ [SUGGESTIONS_CONTAINER_DATA_ATTR]: true }}
        >
            <Controller
                name="country"
                control={control}
                render={({ field, fieldState }) => (
                    <>
                        <Input
                            {...field}
                            label={t('auth.country')}
                            type="text"
                            showClearButton
                            onChange={(e) => {
                                field.onChange(e);
                                handleCountryChange(e.target.value);
                            }}
                            onBlur={(e) => {
                                handleCountryBlur(field.value);
                                field.onBlur();

                                if (countrySuggestionsTimeoutRef.current) {
                                    clearTimeout(countrySuggestionsTimeoutRef.current);
                                }

                                const blurRelatedTarget = e.relatedTarget;

                                countrySuggestionsTimeoutRef.current = setTimeout(() => {
                                    const focusInSuggestions = document.activeElement?.closest('.country-suggestions');
                                    const focusInCountryField
                                        = countryContainerRef.current?.contains(document.activeElement);

                                    const focusMovedInsideContainer = blurRelatedTarget !== null
                                        && countryContainerRef.current?.contains(blurRelatedTarget);

                                    if (!focusInSuggestions && !focusInCountryField && !focusMovedInsideContainer) {
                                        setShowCountrySuggestions(false);
                                    }

                                    countrySuggestionsTimeoutRef.current = null;
                                }, COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS);
                            }}
                            onFocus={() => {
                                setShowCountrySuggestions(true);
                            }}
                            error={fieldState.error?.message ? t(fieldState.error.message) : undefined}
                            fullWidth
                            autoComplete="country"
                            placeholder={isDetectingCountry ? t('auth.detectingCountry') : undefined}
                        />
                        {showCountrySuggestions && filteredSuggestions.length > 0 && (
                            <StyledSuggestions className="country-suggestions">
                                {filteredSuggestions.map((countryItem) => (
                                    <StyledSuggestionButton
                                        key={countryItem.id}
                                        type="button"
                                        onMouseDown={(e) => {
                                            e.preventDefault();
                                            handleCountrySelect(countryItem);
                                        }}
                                    >
                                        {countryItem.name}
                                    </StyledSuggestionButton>
                                ))}
                            </StyledSuggestions>
                        )}
                    </>
                )}
            />
        </StyledCountryContainer>
    );
};
