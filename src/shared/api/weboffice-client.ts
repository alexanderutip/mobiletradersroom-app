import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';

import { authStore } from 'features/auth/model/auth-store';

import {
    HTTP_STATUS_UNAUTHORIZED,
    HTTP_STATUS_FORBIDDEN,
    ERROR_NUMBER_AUTHORIZATION_REQUIRED,
    ERROR_NUMBER_WRONG_AUTHENTICATION_TOKEN
} from '../constants/api';
import { configService } from '../lib/config';

let webofficeClientInstance: AxiosInstance | null = null;
let isLoggingOut = false;

const transformRequest = (data: unknown): string => {
    if (typeof data === 'string') {
        return data;
    }

    const params = new URLSearchParams();
    if (data && typeof data === 'object') {
        Object.entries(data).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
                params.append(key, String(value));
            }
        });
    }

    return params.toString();
};

export const createWebOfficeClient = (): AxiosInstance => {
    try {
        const baseURL = configService.getWebOfficeDomain();

        const client = axios.create({
            baseURL,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            transformRequest: [
                (data: unknown, headers?: InternalAxiosRequestConfig['headers']) => {
                    const contentType = headers?.['Content-Type'] || headers?.['content-type'];
                    if (contentType && String(contentType).includes('application/x-www-form-urlencoded')) {
                        return transformRequest(data);
                    }

                    return data;
                }
            ]
        });

        client.interceptors.response.use(
            (response) => response,
            (error: AxiosError) => {
                const status = error.response?.status;
                const responseData = error.response?.data;

                let errorNumber: number | undefined;
                if (responseData && typeof responseData === 'object' && responseData !== null && 'error_number' in responseData) {
                    const errorNumberValue = responseData.error_number;
                    errorNumber = typeof errorNumberValue === 'number' ? errorNumberValue : undefined;
                }

                const isAuthError
                    = status === HTTP_STATUS_UNAUTHORIZED
                    || status === HTTP_STATUS_FORBIDDEN
                    || errorNumber === ERROR_NUMBER_AUTHORIZATION_REQUIRED
                    || errorNumber === ERROR_NUMBER_WRONG_AUTHENTICATION_TOKEN;

                if (isAuthError && !isLoggingOut) {
                    isLoggingOut = true;

                    authStore.getState().logout();

                    if (window.location.pathname !== '/login') {
                        window.location.href = '/login';
                    }

                    isLoggingOut = false;
                }

                return Promise.reject(error);
            }
        );

        return client;
    } catch {
        return axios.create({
            baseURL: '',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            }
        });
    }
};

export const getWebOfficeClient = (): AxiosInstance => {
    if (!webofficeClientInstance) {
        webofficeClientInstance = createWebOfficeClient();
    }

    return webofficeClientInstance;
};

export const webofficeClient = getWebOfficeClient();
