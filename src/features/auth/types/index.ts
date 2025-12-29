export interface LoginFormData {
    email: string;
    password: string;
}

export interface AuthResponse {
    acsToken: string;
    user: {
        id: string;
        email: string;
        firstName?: string;
        lastName?: string;
        isEmailVerified: boolean;
    };
}
