export const HTTP_STATUS_OK = 200;
export const HTTP_STATUS_BAD_REQUEST = 400;
export const HTTP_STATUS_UNAUTHORIZED = 401;
export const HTTP_STATUS_FORBIDDEN = 403;
export const HTTP_STATUS_CONFLICT = 409;
export const HTTP_STATUS_INTERNAL_SERVER_ERROR = 500;
export const HTTP_STATUS_NO_RESPONSE = 0;

export const ERROR_NUMBER_INVALID_CREDENTIALS = 700;
export const ERROR_NUMBER_INCORRECT_LOGIN_OR_PASSWORD = 740;
export const ERROR_NUMBER_USER_NOT_EXIST = 702;
export const ERROR_NUMBER_USER_NOT_ACTIVE = 716;
export const ERROR_NUMBER_WRONG_ACTIVATION_KEY = 706;
export const ERROR_NUMBER_AUTHORIZATION_REQUIRED = 605;
export const ERROR_NUMBER_WRONG_AUTHENTICATION_TOKEN = 803;

export const MILLISECONDS_PER_SECOND = 1000;
export const SECONDS_PER_MINUTE = 60;
export const MINUTES_PER_HOUR = 60;
export const HOURS_PER_DAY = 24;

export const RAND_PARAM_MIN = 1000000;
export const RAND_PARAM_MAX = 99999999;

const API_V2_BASE = '/api/v_2/';

export const API_CATEGORIES = {
    trading: 'trading',
    page: 'page',
    settings: 'settings',
    crm: 'crm',
    admin: 'admin',
    service: 'service',
    plugin: 'plugin',
    leadgen: 'leadgen',
    postback: 'postback',
    partner: 'partner',
    payments: 'payments'
} as const;

export const buildApiPath = (
    category: keyof typeof API_CATEGORIES | 'v3',
    endpoint: string
): string => {
    if (category === 'v3') {
        return `/v3/${endpoint}`;
    }

    return `${API_V2_BASE}${API_CATEGORIES[category]}/${endpoint}`;
};
