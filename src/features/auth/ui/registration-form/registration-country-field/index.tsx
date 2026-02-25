import { useEffect, useRef } from 'react';
import { Controller, type Control, type UseFormClearErrors } from 'react-hook-form';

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
    clearErrors: UseFormClearErrors<RegistrationFormData>;
    onSelectedCountryChange?: (country: Country | null) => void;
}

export const RegistrationCountryField = ({
    control,
    setValue,
    clearErrors,
    onSelectedCountryChange
}: RegistrationCountryFieldProps) => {
    const { t } = useTranslation();
    const countryBlurredRef = useRef(false);

    const {
        selectedCountry,
        showCountrySuggestions,
        setShowCountrySuggestions,
        countryContainerRef,
        filteredSuggestions,
        isDetectingCountry,
        setSelectedCountry,
        handleCountryChange,
        handleCountryBlur
    } = useRegistrationCountryField({
        setValue,
        clearErrors,
        countryBlurredRef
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
                            countryBlurredRef.current = true;
                            handleCountryBlur(field.value, e.nativeEvent);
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
                                setSelectedCountry(countryItem);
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
