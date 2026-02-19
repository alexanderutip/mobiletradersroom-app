export interface AccountInfo {
    id: number;
    first_name: string;
    second_name: string;
    email: string;
    avatar?: string;
    [key: string]: unknown;
}

export interface GetAccountInfoResponse {
    result: string;
    description?: string;
    error_number?: number;
    values?: AccountInfo;
}
