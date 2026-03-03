import { createStorageService } from './storage-service';

import type { ILocalStorage } from './types';

class LocalStorageService {
    private service = createStorageService('local');

    get(key: 'token'): ILocalStorage['token'];
    get(key: 'userId'): ILocalStorage['userId'];
    get(key: 'acsToken'): ILocalStorage['acsToken'];
    get(key: 'acsUserId'): ILocalStorage['acsUserId'];
    get(key: 'lang'): ILocalStorage['lang'] | null;
    get(key: 'connectionInfo'): ILocalStorage['connectionInfo'];
    get(key: 'blockNotifications'): ILocalStorage['blockNotifications'] | null;
    get(key: 'rememberUser'): ILocalStorage['rememberUser'] | null;
    get(key: 'usersData'): ILocalStorage['usersData'] | null;
    get(key: 'lastActiveTabId'): ILocalStorage['lastActiveTabId'];
    get(key: 'webSocketsPageId'): ILocalStorage['webSocketsPageId'] | null;
    get(key: 'lastEmail'): ILocalStorage['lastEmail'];
    get(key: 'user'): { id: string; email: string; firstName?: string; lastName?: string; isEmailVerified: boolean } | null;
    get(key: string): unknown;

    get(key: string): unknown {
        return this.service.get(key);
    }

    set(key: 'token', value: ILocalStorage['token']): void;
    set(key: 'userId', value: ILocalStorage['userId']): void;
    set(key: 'acsToken', value: ILocalStorage['acsToken']): void;
    set(key: 'acsUserId', value: ILocalStorage['acsUserId']): void;
    set(key: 'lang', value: ILocalStorage['lang']): void;
    set(key: 'connectionInfo', value: ILocalStorage['connectionInfo']): void;
    set(key: 'blockNotifications', value: ILocalStorage['blockNotifications']): void;
    set(key: 'rememberUser', value: ILocalStorage['rememberUser']): void;
    set(key: 'usersData', value: ILocalStorage['usersData']): void;
    set(key: 'lastActiveTabId', value: ILocalStorage['lastActiveTabId']): void;
    set(key: 'webSocketsPageId', value: ILocalStorage['webSocketsPageId']): void;
    set(key: 'lastEmail', value: ILocalStorage['lastEmail']): void;
    set(key: 'user', value: { id: string; email: string; firstName?: string; lastName?: string; isEmailVerified: boolean }): void;
    set(key: string, value: unknown): void;

    set(key: string, value: unknown): void {
        this.service.set(key, value);
    }

    remove(key: string): void {
        this.service.remove(key);
    }
}

export const localStorage = new LocalStorageService();
