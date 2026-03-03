export interface ILocalStorage {
    token: string | null;
    userId: string | null;
    acsToken: string | null;
    acsUserId: string | null;
    lang: 'ru' | 'en' | 'pt';
    connectionInfo: { host: string; port: number } | null;
    blockNotifications: boolean;
    rememberUser: boolean;
    usersData: Array<{ id: number; [key: string]: unknown }>;
    lastActiveTabId: number | null;
    webSocketsPageId: number;
    lastEmail: string | null;
}

export interface ISessionStorage {
    [key: string]: unknown;
}
