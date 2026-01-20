export interface Settings {
    demo_account_deposits: number;
    [key: string]: unknown;
}

export interface GetSettingsResponse {
    result: string;
    description?: string;
    error_number?: number;
    values?: Settings;
}
