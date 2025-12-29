export interface ILocalStorage {
    acsToken: string | null;
    lang: 'ru' | 'en' | 'pt';
    connectionInfo: { host: string; port: number } | null;
    blockNotifications: boolean;
    rememberUser: boolean;
    usersData: Array<{ id: number; [key: string]: unknown }>;
    lastActiveTabId: number | null;
    webSocketsPageId: number;
}

export interface ISessionStorage {
    [key: string]: unknown;
}
