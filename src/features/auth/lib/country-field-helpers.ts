import type { Country } from 'entities/country';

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
    trimmedValue: string
): Country | undefined {
    if (trimmedValue === '') {
        return undefined;
    }

    const lower = trimmedValue.toLowerCase();

    return countries.find(
        (c) => c.name !== 'Default'
            && (c.name.toLowerCase() === lower || c.code.toLowerCase() === lower)
    );
}

export function formatPhoneCode(phoneCode: string): string {
    return phoneCode.startsWith('+') ? phoneCode : `+${phoneCode}`;
}
