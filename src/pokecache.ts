

export class Cache {
    #cache = new Map<string, unknown>();

    constructor() {};

    add<T>(key: string, val: T) {
        this.#cache.set(key, val);
    }

    get<T>(key: string): T | undefined {
        const cacheKey = this.#cache.get(key);
        return cacheKey as T;
    }
};