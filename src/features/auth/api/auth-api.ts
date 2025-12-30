import { webofficeClient } from 'shared/api/weboffice-client';
import { getAuthParams } from 'shared/lib/api-request-params';

export interface LoginRequest {
    email: string;
    password: string;
    wt?: boolean;
    terminalType?: string;
    accountId?: number;
}

export interface LoginResponseRaw {
    result: string;
    error_number?: number;
    description?: string;
    values?: {
        user_id: number;
        auth_token: string;
        [key: string]: unknown;
    };
}

export interface LoginResponse {
    result: string;
    token: string;
    tokenExpire: string;
    userId: number;
    utipToken?: string;
    accountId?: number;
    utipAccountId?: number;
    isDemo?: boolean;
    utipServerHost?: string;
    utipServerPort?: string;
    utipServerPCTerminalHost?: string;
    utipServerPCTerminalPort?: string;
    utipServerId?: number;
    woToken?: string;
    m4Token?: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    passwordRepeat?: string;
    name: string;
    surname: string;
    country?: string;
    patronymic?: string;
    login?: string;
    phone?: string;
    isPasswordHash?: boolean;
}

export interface RegisterResponseRaw {
    result: string;
    description?: string;
    error_number?: number;
    values?: {
        activation_key: string;
        activation_type: string;
        user_email: string;
    };
}

export interface RegisterResponse {
    result: string;
    activationKey?: string;
    activationType?: string;
    userEmail?: string;
}

export interface ActivateRequest {
    email: string;
    code: string;
    isNotCreateAccounts?: boolean;
    language?: number;
}

export interface ActivateResponse {
    result: string;
}

export interface VerifyEmailCodeRequest {
    email: string;
    code: string;
}

export interface VerifyEmailCodeResponse {
    token: string;
    userId: number;
    tokenExpire: string;
    user: {
        id: string;
        email: string;
        firstName?: string;
        lastName?: string;
        isEmailVerified: boolean;
    };
}

export interface VerifyEmailRequest {
    email: string;
}

export interface VerifyEmailResponse {
    available: boolean;
}

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
    const authParams = getAuthParams();

    const requestData = {
        ...authParams,
        user_email: data.email,
        password: data.password
    };

    const response = await webofficeClient.post<LoginResponseRaw>('/api/v_2/page/Login', requestData);

    if (response.data.result === 'success' && response.data.values) {
        return {
            result: 'success',
            token: response.data.values.auth_token,
            tokenExpire: '',
            userId: response.data.values.user_id
        } as LoginResponse;
    }

    const error = new Error(response.data.description || 'Login failed') as Error & {
        response?: {
            data?: {
                result?: string;
                error_number?: number;
                description?: string;
            };
        };
    };

    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description
        }
    };

    throw error;
};

export const register = async (data: RegisterRequest): Promise<RegisterResponse> => {
    const authParams = getAuthParams();

    const requestData = {
        ...authParams,
        email: data.email,
        first_name: data.name,
        second_name: data.surname,
        login: data.login || data.email,
        password: data.password,
        ...(data.passwordRepeat && { password_repeat: data.passwordRepeat }),
        ...(data.country && { country: data.country }),
        ...(data.patronymic && { patronymic: data.patronymic }),
        ...(data.phone && { phone: data.phone }),
        ...(data.isPasswordHash && { password_hash: data.isPasswordHash ? 1 : 0 })
    };

    const response = await webofficeClient.post<RegisterResponseRaw>('/api/v_2/page/RegisterUser', requestData);

    if (response.data.result === 'success' && response.data.values) {
        return {
            result: 'success',
            activationKey: response.data.values.activation_key,
            activationType: response.data.values.activation_type,
            userEmail: response.data.values.user_email
        };
    }

    const error = new Error(response.data.description || 'Registration failed') as Error & {
        response?: {
            data?: {
                result?: string;
                error_number?: number;
                description?: string;
            };
        };
    };

    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description
        }
    };

    throw error;
};

export const activate = async (data: ActivateRequest): Promise<ActivateResponse> => {
    const response = await webofficeClient.post<ActivateResponse>('/v3/activate', data);

    return response.data;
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
    // TODO: Implement email verification API call
    Promise.resolve({ available: true });

export interface PasswordRecoveryRequest {
    email: string;
}

export interface PasswordRecoveryResponseRaw {
    result: string;
    error_number?: number;
    description?: string;
    errors?: Array<string>;
}

export interface PasswordRecoveryResponse {
    result: string;
    description?: string;
}

export interface ChangePasswordWithKeyRequest {
    email: string;
    activationKey: string;
    newPassword: string;
    passwordRepeat: string;
}

export interface ChangePasswordWithKeyResponseRaw {
    result: string;
    error_number?: number;
    description?: string;
    errors?: Array<string>;
    values?: {
        user_id?: number;
        auth_token?: string;
        user_email: string;
    };
}

export interface ChangePasswordWithKeyResponse {
    result: string;
    description?: string;
    userId?: number;
    token?: string;
    userEmail?: string;
}

export const generateRecoveryPasswordLetter = async (
    data: PasswordRecoveryRequest
): Promise<PasswordRecoveryResponse> => {
    const authParams = getAuthParams();

    const requestData = {
        ...authParams,
        user_email: data.email,
        type_link_url: 2
    };

    const response = await webofficeClient.post<PasswordRecoveryResponseRaw>(
        '/api/v_2/page/GenerateRecoveryPasswordLetter',
        requestData
    );

    if (response.data.result === 'success') {
        return {
            result: 'success',
            description: response.data.description
        };
    }

    const error = new Error(response.data.description || 'Password recovery failed') as Error & {
        response?: {
            data?: {
                result?: string;
                error_number?: number;
                description?: string;
            };
        };
    };

    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description
        }
    };

    throw error;
};

export const changePasswordWithActivationKey = async (
    data: ChangePasswordWithKeyRequest
): Promise<ChangePasswordWithKeyResponse> => {
    const authParams = getAuthParams();

    const requestData = {
        ...authParams,
        user_email: data.email,
        activation_key: data.activationKey,
        new_password: data.newPassword,
        password_repeat: data.passwordRepeat
    };

    const response = await webofficeClient.post<ChangePasswordWithKeyResponseRaw>(
        '/api/v_2/page/ChangePassword',
        requestData
    );

    if (response.data.result === 'success') {
        return {
            result: 'success',
            description: response.data.description,
            userId: response.data.values?.user_id,
            token: response.data.values?.auth_token,
            userEmail: response.data.values?.user_email
        };
    }

    const error = new Error(response.data.description || 'Password change failed') as Error & {
        response?: {
            data?: {
                result?: string;
                error_number?: number;
                description?: string;
            };
        };
    };

    error.response = {
        data: {
            result: response.data.result,
            error_number: response.data.error_number,
            description: response.data.description
        }
    };

    throw error;
};