const AVATAR_MAX_SIZE_MB = 5;
const BYTES_PER_KB = 1024;

export const AVATAR_MAX_SIZE_BYTES = AVATAR_MAX_SIZE_MB * BYTES_PER_KB * BYTES_PER_KB;
export const AVATAR_ACCEPTED_TYPES: ReadonlyArray<string> = ['image/jpeg', 'image/png'];

export function isAcceptedAvatarType(type: string): boolean {
    return type === 'image/jpeg' || type === 'image/png';
}

export const COUNTRY_NAME_EXCLUDED = 'Default';

export const GENDER_API = {
    NOT_SPECIFIED: 0,
    MALE: 1,
    FEMALE: 2
} satisfies Record<string, number>;

export type ProfileFormGender = 'male' | 'female' | 'not_specified';

export const GENDER_FORM_TO_API: Record<ProfileFormGender, number> = {
    not_specified: GENDER_API.NOT_SPECIFIED,
    male: GENDER_API.MALE,
    female: GENDER_API.FEMALE
};
