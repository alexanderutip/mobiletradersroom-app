import { webofficeClient } from 'shared/api/weboffice-client';
import { getAuthParams } from 'shared/lib/api-request-params';

export interface ACSLoginRequest {
    email: string;
    password: string;
    wt?: boolean;
    terminalType?: string;
    acsAccountId?: number;
}

export interface LoginResponse {
    result: string;
    error_number?: number;
    description?: string;
    values?: {
        user_id: number;
        auth_token: string;
        [key: string]: unknown;
    };
}

export interface ACSLoginResponse {
    result: string;
    acsToken: string;
    acsTokenExpire: string;
    acsUserId: number;
    utipToken?: string;
    acsAccountId?: number;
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

export interface ACSRegisterRequest {
    email: string;
    password: string;
    name: string;
    surname: string;
    country?: string;
    patronymic?: string;
    login?: string;
    isPasswordHash?: boolean;
}

export interface ACSRegisterResponse {
    result: string;
}

export interface ACSActivateRequest {
    email: string;
    code: string;
    isNotCreateAccounts?: boolean;
    language?: number;
}

export interface ACSActivateResponse {
    result: string;
}

export interface VerifyEmailCodeRequest {
    email: string;
    code: string;
}

export interface VerifyEmailCodeResponse {
    acsToken: string;
    acsUserId: number;
    acsTokenExpire: string;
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

export const acsLogin = async (data: ACSLoginRequest): Promise<ACSLoginResponse> => {
    const authParams = getAuthParams();

    const requestData = {
        ...authParams,
        user_email: data.email,
        password: data.password
    };

    const response = await webofficeClient.post<LoginResponse>('/api/v_2/page/Login', requestData);

    if (response.data.result === 'success' && response.data.values) {
        return {
            result: 'success',
            acsToken: response.data.values.auth_token,
            acsTokenExpire: '',
            acsUserId: response.data.values.user_id
        } as ACSLoginResponse;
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

export const acsRegister = async (data: ACSRegisterRequest): Promise<ACSRegisterResponse> => {
    const response = await webofficeClient.post<ACSRegisterResponse>('/v3/register', data);

    return response.data;
};

export const acsActivate = async (data: ACSActivateRequest): Promise<ACSActivateResponse> => {
    const response = await webofficeClient.post<ACSActivateResponse>('/v3/activate', data);

    return response.data;
};

export const verifyEmailCode = async (
    data: VerifyEmailCodeRequest & { password?: string }
): Promise<VerifyEmailCodeResponse> => {
    await acsActivate({
        email: data.email,
        code: data.code
    });

    if (data.password) {
        const loginResponse = await acsLogin({
            email: data.email,
            password: data.password
        });

        return {
            acsToken: loginResponse.acsToken,
            acsUserId: loginResponse.acsUserId,
            acsTokenExpire: loginResponse.acsTokenExpire,
            user: {
                id: String(loginResponse.acsUserId),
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
