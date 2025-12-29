import { createStorageService } from './storage-service';

class SessionStorageService {
    private service = createStorageService('session');

    get<T>(key: string): T | null {
        return this.service.get<T>(key);
    }

    set(key: string, value: unknown): void {
        this.service.set(key, value);
    }

    remove(key: string): void {
        this.service.remove(key);
    }
}

export const sessionStorage = new SessionStorageService();
