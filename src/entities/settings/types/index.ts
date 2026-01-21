export interface Settings {
    demo_account_deposits: number;
    [key: string]: string | number | null | undefined | Array<string>
        | Record<string, string | number> | Record<number, string>;
}

export interface GetSettingsResponse {
    result: string;
    description?: string;
    error_number?: number;
    values?: Settings;
}
