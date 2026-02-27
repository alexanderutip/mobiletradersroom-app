let countryBlurred = false;

export const registrationCountryValidation = {
    markCountryBlurred: (): void => {
        countryBlurred = true;
    },
    getShouldValidateOnBlur: (): boolean => {
        const value = countryBlurred;
        countryBlurred = false;

        return value;
    },
    validateCountryValue: (_value: string): boolean => true
};
