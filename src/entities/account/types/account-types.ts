export interface AccountType {
    id: number;
    group_name: string;
    leverage: number;
    demo_group: number;
    currency_id: number;
    currency?: string;
    hidden: number;
    server_id: number;
    server_name?: string;
    server_type?: string;
}

export interface RawAccountType {
    id: string;
    group_name: string;
    leverage: string;
    demo_group: string;
    currency_id: string;
    currency?: string;
    hidden: string;
    server_id: string;
    server_name?: string;
    server_type?: string;
}

export interface GetGroupsResponse {
    result?: string;
    description?: string;
    error_number?: number;
    values?: Record<string, RawAccountType> | Array<RawAccountType>;
}

export interface CreateAccountRequest {
    group_id: number;
    leverage_id?: number;
    deposit?: number;
}

export interface CreateAccountResponse {
    result: string;
    description?: string;
    error_number?: number;
    errors?: Record<string, Array<string>>;
    values?: {
        account_id?: number;
        server_account?: number;
        user_email?: string;
    };
}

export interface Currency {
    id: number;
    code: string;
    name?: string;
}

export interface GetCurrenciesResponse {
    result: string;
    description?: string;
    error_number?: number;
    values?: Record<string, Currency>;
}
