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

            if (!item) {
                return null;
            }

            const parsed = JSON.parse(item);

            return parsed;
        } catch {
            this.remove(key);

            return null;
        }
    }

    set(key: string, value: unknown): void {
        this.storage.setItem(key, JSON.stringify(value));
    }

    remove(key: string): void {
        this.storage.removeItem(key);
    }
}

export const createStorageService = (type: 'local' | 'session' = 'local'): StorageService => new StorageServiceImpl(type);
