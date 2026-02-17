import { useEffect } from 'react';
import { Controller, type Control, type UseFormClearErrors, type UseFormSetError } from 'react-hook-form';

import { SUGGESTIONS_CONTAINER_DATA_ATTR } from 'shared/constants';
import { useTranslation } from 'shared/lib/i18n';
import { Input } from 'shared/ui';

import { COUNTRY_SUGGESTIONS_CLASS } from '../../../constants';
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
        filteredSuggestions,
        isDetectingCountry,
        handleCountrySelect,
        handleCountryChange,
        handleCountryInputBlur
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
                            handleCountryInputBlur(field.value, e.nativeEvent);
                            field.onBlur();
                        }}
                        onFocus={() => {
                            setShowCountrySuggestions(true);
                        }}
                        error={fieldState.error?.message ? t(fieldState.error.message) : undefined}
                        fullWidth
                        autoComplete="country"
                        placeholder={isDetectingCountry ? t('auth.detectingCountry') : undefined}
                    />
                )}
            />
            {showCountrySuggestions && filteredSuggestions.length > 0 && (
                <StyledSuggestions className={COUNTRY_SUGGESTIONS_CLASS}>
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
        </StyledCountryContainer>
    );
};
