import { getWebOfficeClient } from 'shared/api/weboffice-client';
import { buildApiPath } from 'shared/constants/api';
import { getAuthRequestParams, getRandParam, getRequestKey } from 'shared/lib/api-request-params';

import { authStore } from '../model/auth-store';

import type { LoginResponse } from '../types';
import type {
    LoginRequest,
    LoginResponseRaw,
    LoginACSResponseRaw,
    LoginACSResponse,
    RegisterRequest,
    RegisterResponseRaw,
    RegisterResponse,
    ActivateRequest,
    ActivateResponse,
    ActivateByLinkRequest,
    ActivateByLinkResponseRaw,
    ActivateByLinkResponse,
    VerifyEmailCodeRequest,
    VerifyEmailCodeResponse,
    VerifyEmailResponse,
    PasswordRecoveryRequest,
    PasswordRecoveryResponseRaw,
    PasswordRecoveryResponse,
    ChangePasswordWithKeyRequest,
    ChangePasswordWithKeyResponseRaw,
    ChangePasswordWithKeyResponse,
    AuthErrorResponse
} from './types';

export async function login(data: LoginRequest): Promise<LoginResponse> {
    const requestData = getAuthRequestParams({
        isAuthRequired: false,
        additionalParams: {
            user_email: data.email,
            password: data.password
        }
    });

    const response = await getWebOfficeClient().post<LoginResponseRaw>(
        buildApiPath('page', 'Login'),
        requestData
    );

    if (response.data.result === 'success' && response.data.values) {
        const loginResponse: LoginResponse = {
            result: 'success',
            token: response.data.values.auth_token,
            tokenExpire: response.data.values.auth_token_expire ? String(response.data.values.auth_token_expire) : '',
            userId: response.data.values.user_id
        };

        return loginResponse;
    }

    const error: Error & AuthErrorResponse = new Error(response.data.description || 'Login failed');

    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description,
            errors: response.data.errors
        }
    };

    throw error;
}

export async function loginACS(authToken: string): Promise<LoginACSResponse> {
    const randParam = getRandParam();
    const requestData = {
        key: getRequestKey(randParam),
        rand_param: randParam,
        auth_token: authToken
    };

    const response = await getWebOfficeClient().post<LoginACSResponseRaw>(
        buildApiPath('page', 'LoginACS'),
        requestData
    );

    if (response.data.result === 'success' && response.data.values) {
        const { acs_user_id, token, live_time_token } = response.data.values;

        return {
            acsUserId: acs_user_id,
            token,
            liveTimeToken: live_time_token
        };
    }

    const error: Error & AuthErrorResponse = new Error(
        response.data.description || 'Login ACS failed'
    );

    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description,
            errors: response.data.errors
        }
    };

    throw error;
}

export const register = async (data: RegisterRequest): Promise<RegisterResponse> => {
    const requestData = getAuthRequestParams({
        isAuthRequired: false,
        additionalParams: {
            email: data.email,
            first_name: data.name,
            second_name: data.surname,
            login: data.login || data.email,
            password: data.password,
            send_email: 1,
            ...(data.passwordRepeat && { password_repeat: data.passwordRepeat }),
            ...(data.country && { country: data.country }),
            ...(data.patronymic && { patronymic: data.patronymic }),
            ...(data.phone && { phone: data.phone }),
            ...(data.isPasswordHash && { password_hash: data.isPasswordHash ? 1 : 0 })
        }
    });

    const response = await getWebOfficeClient().post<RegisterResponseRaw>(
        buildApiPath('page', 'RegisterUser'),
        requestData
    );

    if (response.data.result === 'success' && response.data.values) {
        return {
            result: 'success',
            activationKey: response.data.values.activation_key,
            activationType: response.data.values.activation_type,
            userEmail: response.data.values.user_email
        };
    }

    const error: Error & AuthErrorResponse = new Error(response.data.description || 'Registration failed');

    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description,
            errors: response.data.errors
        }
    };

    throw error;
};

export const activate = async (data: ActivateRequest): Promise<ActivateResponse> => {
    const response = await getWebOfficeClient().post<ActivateResponse>(
        buildApiPath('v3', 'activate'),
        data
    );

    return response.data;
};

export const activateByLink = async (
    data: ActivateByLinkRequest
): Promise<ActivateByLinkResponse> => {
    const requestData = getAuthRequestParams({
        isAuthRequired: false,
        additionalParams: {
            activation_key: data.activationKey,
            activation_type: data.activationType
        }
    });

    const response = await getWebOfficeClient().get<ActivateByLinkResponseRaw>(
        buildApiPath('page', 'Activation'),
        { params: requestData }
    );

    if (response.data.result === 'success' && response.data.values) {
        const { user_id, auth_token, user_email } = response.data.values;

        return {
            userId: user_id,
            token: auth_token,
            userEmail: user_email
        };
    }

    const error: Error & AuthErrorResponse = new Error(
        response.data.description || 'Activation failed'
    );
    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description,
            errors: undefined
        }
    };
    throw error;
};

export const verifyEmailCode = async (
    data: VerifyEmailCodeRequest & { password?: string }
): Promise<VerifyEmailCodeResponse> => {
    await activate({
        email: data.email,
        code: data.code
    });

    if (data.password) {
        const loginResponse = await login({
            email: data.email,
            password: data.password
        });

        try {
            const acsResponse = await loginACS(loginResponse.token);

            authStore.getState().setAcsCredentials(
                String(acsResponse.token),
                String(acsResponse.acsUserId)
            );
        } catch {}

        return {
            token: loginResponse.token,
            userId: loginResponse.userId,
            tokenExpire: loginResponse.tokenExpire,
            user: {
                id: String(loginResponse.userId),
                email: data.email,
                isEmailVerified: true
            }
        };
    }

    throw new Error('Password required for login after activation');
};

export const verifyEmail = (): Promise<VerifyEmailResponse> =>
    Promise.resolve({ available: true });

export const generateRecoveryPasswordLetter = async (
    data: PasswordRecoveryRequest
): Promise<PasswordRecoveryResponse> => {
    const requestData = getAuthRequestParams({
        isAuthRequired: false,
        additionalParams: {
            user_email: data.email,
            type_link_url: 2
        }
    });

    const response = await getWebOfficeClient().post<PasswordRecoveryResponseRaw>(
        buildApiPath('page', 'GenerateRecoveryPasswordLetter'),
        requestData
    );

    if (response.data.result === 'success') {
        return {
            result: 'success',
            description: response.data.description
        };
    }

    const error: Error & AuthErrorResponse = new Error(response.data.description || 'Password recovery failed');

    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description,
            errors: response.data.errors
        }
    };

    throw error;
};

export const changePasswordWithActivationKey = async (
    data: ChangePasswordWithKeyRequest
): Promise<ChangePasswordWithKeyResponse> => {
    const requestData = getAuthRequestParams({
        isAuthRequired: false,
        additionalParams: {
            user_email: data.email,
            activation_key: data.activationKey,
            new_password: data.newPassword,
            password_repeat: data.passwordRepeat
        }
    });

    const response = await getWebOfficeClient().post<ChangePasswordWithKeyResponseRaw>(
        buildApiPath('page', 'ChangePassword'),
        requestData
    );

    if (response.data.result === 'success') {
        const token = response.data.values?.auth_token;

        if (token) {
            try {
                const acsResponse = await loginACS(token);

                authStore.getState().setAcsCredentials(
                    String(acsResponse.token),
                    String(acsResponse.acsUserId)
                );
            } catch {}
        }

        return {
            result: 'success',
            description: response.data.description,
            userId: response.data.values?.user_id,
            token,
            userEmail: response.data.values?.user_email
        };
    }

    const error: Error & AuthErrorResponse = new Error(response.data.description || 'Password change failed');

    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description,
            errors: response.data.errors
        }
    };

    throw error;
};
