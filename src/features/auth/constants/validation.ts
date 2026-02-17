export const MIN_EMAIL_LENGTH = 3;
export const MIN_EMAIL_LENGTH_FOR_VALIDATION = 2;
export const MIN_RECOVERY_EMAIL_LENGTH = 2;
export const MAX_EMAIL_LENGTH = 255;

export const MIN_PASSWORD_LENGTH = 5;
export const MAX_PASSWORD_LENGTH = 15;

export const MIN_REGISTRATION_PASSWORD_LENGTH = 8;
export const MAX_REGISTRATION_PASSWORD_LENGTH = 15;

export const MIN_SEARCH_QUERY_LENGTH = 1;

export const MAX_COUNTRY_SUGGESTIONS = 5;
export const MAX_DROPDOWN_HEIGHT = 60;

export const COUNTRY_SUGGESTIONS_CLOSE_DELAY_MS = 200;
export const COUNTRY_SUGGESTIONS_CLASS = 'country-suggestions';
export const COUNTRY_SUGGESTIONS_SELECTOR = `.${COUNTRY_SUGGESTIONS_CLASS}`;

export const EMAIL_REGEX = /^[a-zA-Z0-9@._-]+$/;
export const PASSWORD_UPPERCASE_REGEX = /[A-Z]/;
export const PASSWORD_LOWERCASE_REGEX = /[a-z]/;
export const PASSWORD_DIGIT_REGEX = /[0-9]/;
export const PASSWORD_FORBIDDEN_CHARS_REGEX = /[&?'"<>]/;
