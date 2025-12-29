interface StorageService {
    get<T>(key: string): T | null;
    set(key: string, value: unknown): void;
    remove(key: string): void;
}

class StorageServiceImpl implements StorageService {
    private storage: Storage;

    constructor(type: 'local' | 'session' = 'local') {
        this.storage = type === 'local' ? localStorage : sessionStorage;
    }

    get<T>(key: string): T | null {
        try {
            const item = this.storage.getItem(key);

            return item ? (JSON.parse(item) as T) : null;
        } catch (error) {
            console.error(`Failed to parse storage key "${key}":`, error);
            this.remove(key);

            return null;
        }
    }

    set(key: string, value: unknown): void {
        try {
            this.storage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Failed to set storage key "${key}":`, error);
            throw error;
        }
    }

    remove(key: string): void {
        this.storage.removeItem(key);
    }
}

export const createStorageService = (type: 'local' | 'session' = 'local'): StorageService => new StorageServiceImpl(type);
