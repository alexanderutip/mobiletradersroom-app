import { configService } from 'shared/lib/config';

import type { Country } from 'entities/country';

export function isCountryBlocked(country: Country): boolean {
    const { blockReg, countries: blockedCountries } = configService.getBlockAccessByCountries();

    if (!blockReg || blockedCountries.length === 0) {
        return false;
    }

    const blockedUpper = blockedCountries.map((code) => code.toUpperCase());

    return blockedUpper.includes(country.code.toUpperCase());
}

export function findCountryByCode(
    countries: Array<Country>,
    code: string
): Country | undefined {
    const codeUpper = code.toUpperCase();

    return countries.find(
        (c) => c.code.toUpperCase() === codeUpper && c.name !== 'Default'
    );
}

export function findCountryByInput(
    countries: Array<Country>,
    searchQuery: string
): Country | undefined {
    if (searchQuery === '') {
        return undefined;
    }

    const lower = searchQuery.toLowerCase();
    const matched = countries.find(
        (c) => c.name !== 'Default'
            && (c.name.toLowerCase() === lower || c.code.toLowerCase() === lower)
    );

    if (!matched || isCountryBlocked(matched)) {
        return undefined;
    }

    return matched;
}

export function formatPhoneCode(phoneCode: string): string {
    return phoneCode.startsWith('+') ? phoneCode : `+${phoneCode}`;
}
