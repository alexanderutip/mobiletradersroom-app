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

    if (blockReg) {
        const blockedUpper = blockedCountries.map((code) => code.toUpperCase());
        filtered = filtered.filter(
            (countryItem) => !blockedUpper.includes(countryItem.code.toUpperCase())
        );
    }

    return filtered.sort((a, b) => a.name.localeCompare(b.name));
}
