import { z } from 'zod';

const NAME_REGEX = /^[a-zA-Zа-яА-ЯёЁ]+$/;

export const MIN_AGE_YEARS = 18;
export const ISO_DATE_STRING_LENGTH = 10;
const MIN_NAME_LENGTH = 1;

function getMaxBirthDate(): Date {
    const date = new Date();
    date.setFullYear(date.getFullYear() - MIN_AGE_YEARS);

    return date;
}

function parseDateString(value: string): Date | null {
    if (!value || typeof value !== 'string') {
        return null;
    }
    const parsed = new Date(value);

    return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export const personalDataSchema = z.object({
    firstName: z
        .string()
        .min(MIN_NAME_LENGTH, 'profile.firstNameRequired')
        .refine((val) => NAME_REGEX.test(val.trim()), 'profile.nameOnlyLetters'),
    lastName: z
        .string()
        .min(MIN_NAME_LENGTH, 'profile.lastNameRequired')
        .refine((val) => NAME_REGEX.test(val.trim()), 'profile.nameOnlyLetters'),
    dateOfBirth: z
        .string()
        .min(MIN_NAME_LENGTH, 'profile.dateOfBirthRequired')
        .refine((val) => {
            const date = parseDateString(val);
            if (!date) {
                return false;
            }
            const max = getMaxBirthDate();

            return date <= max;
        }, 'profile.ageRestriction'),
    gender: z.enum(['male', 'female', 'not_specified']),
    country: z.string(),
    address: z.string()
});

export type PersonalDataFormValues = z.infer<typeof personalDataSchema>;

export const DEFAULT_BIRTH_DATE = '1970-01-01';
export const DEFAULT_GENDER = 'not_specified' as const;
