import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';

import { isAuthorizationError, handleAuthorizationError, isApiResponse } from '../lib/auth-error-handler';
import { configService } from '../lib/config';

let webofficeClientInstance: AxiosInstance | null = null;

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
            (response) => {
                const responseData = response.data;

                if (isAuthorizationError(responseData)) {
                    handleAuthorizationError();
                    const description = isApiResponse(responseData) ? responseData.description : undefined;
                    const error = new Error(description || 'Authorization is required');
                    const axiosError: AxiosError = Object.assign(error, {
                        response,
                        isAxiosError: true,
                        config: response.config,
                        request: response.request,
                        toJSON: () => ({
                            message: error.message,
                            name: error.name,
                            stack: error.stack,
                            config: response.config,
                            code: undefined,
                            status: response.status
                        })
                    });

                    return Promise.reject(axiosError);
                }

                return response;
            },
            (error: AxiosError) => {
                const responseData = error.response?.data;

                if (isAuthorizationError(responseData)) {
                    handleAuthorizationError();

                    return Promise.reject(error);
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
