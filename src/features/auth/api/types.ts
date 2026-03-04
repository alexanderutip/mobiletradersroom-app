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
    errors?: Record<string, Array<string>>;
    values?: {
        user_id: number;
        auth_token: string;
        [key: string]: unknown;
    };
}

export interface LoginACSResponseRaw {
    result: string;
    description?: string;
    error_number?: string;
    errors?: Array<string>;
    values?: {
        acs_user_id: number;
        token: number;
        live_time_token: number;
    };
}

export interface LoginACSResponse {
    acsUserId: number;
    token: number;
    liveTimeToken: number;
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
    errors?: Record<string, Array<string>>;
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

export interface ActivateByLinkRequest {
    activationKey: string;
    activationType: string;
}

export interface ActivateByLinkResponseRaw {
    result: string;
    description?: string;
    error_number?: number;
    values?: {
        user_id: number;
        auth_token: string;
        user_email?: string;
        send_password?: number;
        account?: number;
        [key: string]: unknown;
    };
}

export interface ActivateByLinkResponse {
    userId: number;
    token: string;
    userEmail?: string;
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

export interface VerifyEmailResponse {
    available: boolean;
}

export interface PasswordRecoveryRequest {
    email: string;
}

export interface PasswordRecoveryResponseRaw {
    result: string;
    error_number?: number;
    description?: string;
    errors?: Record<string, Array<string>>;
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
    errors?: Record<string, Array<string>>;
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

export interface AuthErrorResponse {
    response?: {
        data?: {
            result?: string;
            error_number?: number | string;
            description?: string;
            errors?: Record<string, Array<string>> | Array<string>;
        };
    };
}
