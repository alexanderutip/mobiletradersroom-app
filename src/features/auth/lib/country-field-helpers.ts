import type { Country } from 'entities/country';

export function isCountryBlocked(
    country: Country,
    blockReg: boolean,
    blockedCountries: Array<string>
): boolean {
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

export interface FindCountryByInputOptions {
    blockReg: boolean;
    blockedCountries: Array<string>;
}

export function findCountryByInput(
    countries: Array<Country>,
    trimmedValue: string,
    options?: FindCountryByInputOptions
): Country | undefined {
    if (trimmedValue === '') {
        return undefined;
    }

    const lower = trimmedValue.toLowerCase();
    const matched = countries.find(
        (c) => c.name !== 'Default'
            && (c.name.toLowerCase() === lower || c.code.toLowerCase() === lower)
    );

    if (!matched) {
        return undefined;
    }

    if (isCountryBlocked(matched, options?.blockReg ?? false, options?.blockedCountries ?? [])) {
        return undefined;
    }

    return matched;
}

export function formatPhoneCode(phoneCode: string): string {
    return phoneCode.startsWith('+') ? phoneCode : `+${phoneCode}`;
}
