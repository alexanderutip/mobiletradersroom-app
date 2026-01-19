import md5 from 'crypto-js/md5';

import { authStore } from 'features/auth/model/auth-store';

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
    isAuthRequired?: boolean;
    additionalParams?: Record<string, string | number>;
}

export const getAuthRequestParams = (options: AuthRequestParamsOptions = {}) => {
    const authParams = getAuthParams();
    const params: Record<string, string | number> = {
        ...authParams,
        ...options.additionalParams
    };

    if (options.isAuthRequired !== false) {
        const token = localStorage.get('token');
        const userId = localStorage.get('userId');
        const tokenExpire = localStorage.get('tokenExpire');

        if (!token) {
            authStore.getState().logout();

            if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
                window.location.href = '/login';
            }

            throw new Error('Authentication token is missing');
        }

        if (tokenExpire) {
            const expireTime = new Date(String(tokenExpire)).getTime();
            const currentTime = Date.now();

            if (!isNaN(expireTime) && expireTime < currentTime) {
                authStore.getState().logout();

                if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
                    window.location.href = '/login';
                }

                throw new Error('Authentication token has expired');
            }
        }

        params.auth_token = token;
        if (userId) {
            params.user_id = userId;
        }
    }

    return params;
};
