import { isCountryBlocked } from './country-field-helpers';

import type { Country } from 'entities/country';

export function filterCountrySuggestions(
    allCountries: Array<Country>,
    query: string,
    blockReg: boolean,
    blockedCountries: Array<string>
): Array<Country> {
    const trimmed = query.trim().toLowerCase();
    let filtered = allCountries;

    if (trimmed.length > 0) {
        filtered = allCountries.filter(
            (countryItem) => countryItem.name.toLowerCase().includes(trimmed)
                || countryItem.code.toLowerCase().includes(trimmed)
        );
    }

    filtered = filtered.filter((countryItem) => countryItem.name !== 'Default');
    filtered = filtered.filter(
        (countryItem) => !isCountryBlocked(countryItem, blockReg, blockedCountries)
    );

    return filtered.sort((a, b) => a.name.localeCompare(b.name));
}
