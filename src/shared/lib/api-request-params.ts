import md5 from 'crypto-js/md5';

import { RAND_PARAM_MIN, RAND_PARAM_MAX } from 'shared/constants';

import { configService } from './config';
import { i18n } from './i18n';
import { localStorage } from './storage';

export const getRandParam = (): number =>
    Math.floor(Math.random() * (RAND_PARAM_MAX - RAND_PARAM_MIN + 1)) + RAND_PARAM_MIN;

export const getRequestKey = (randParam: number): string => {
    const apiKey = configService.getApiKey();

    return md5(apiKey + randParam).toString();
};

export const getAuthParams = () => {
    const randParam = getRandParam();
    const key = getRequestKey(randParam);
    const language = i18n.getLanguage();

    return {
        key,
        rand_param: randParam,
        languages: language
    };
};

export interface AuthRequestParamsOptions {
    requireAuth?: boolean;
    noAuth?: boolean;
    additionalParams?: Record<string, string | number>;
}

export const getAuthRequestParams = (options: AuthRequestParamsOptions = {}) => {
    const authParams = getAuthParams();
    const params: Record<string, string | number> = {
        ...authParams,
        ...options.additionalParams
    };

    if (!options.noAuth) {
        const token = localStorage.get('token');
        const userId = localStorage.get('userId');

        if (options.requireAuth) {
            if (!token || !userId) {
                throw new Error('Authentication token or user ID is missing');
            }
            params.auth_token = token;
            params.user_id = userId;
        } else if (token) {
            params.auth_token = token;
            if (userId) {
                params.user_id = userId;
            }
        }
    }

    return params;
};
