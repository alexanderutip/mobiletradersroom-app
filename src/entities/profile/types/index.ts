export interface AccountInfo {
    id: number;
    first_name: string;
    second_name: string;
    email: string;
    avatar?: string;
    country?: string;
    address?: string;
    [key: string]: unknown;
}

export interface GetAccountInfoResponse {
    result: string;
    description?: string;
    error_number?: number;
    values?: AccountInfo;
}

export interface UpdateAccountInfoRequest {
    first_name: string;
    second_name: string;
    country?: string;
    address?: string;
    date_of_birth: number;
    gender: number;
    avatar?: string;
}

export interface UpdateAccountInfoResponse {
    result: string;
    description?: string;
    error_number?: number;
    values?: AccountInfo;
}
