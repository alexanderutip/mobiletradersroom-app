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
