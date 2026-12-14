

export class Cache {
    #cache = new Map<string, CacheEntry<unknown>>();
    #interval;
    #reapIntervalId: NodeJS.Timeout | undefined;

    constructor(interval: number) {
        this.#interval = interval;
        this.#reapIntervalId = setInterval(() => {
            this.#reap();
        }, this.#interval);
    }

    add<T>(key: string, val: T) {
        this.#cache.set(key, {
            createdAt: Date.now(),
            val: val,
        });
    }

    get<T>(key: string): T | undefined {
        const cacheKey = this.#cache.get(key);
        if (cacheKey) {
            return cacheKey.val as T;
        }
        return undefined;
    }

    #reap() {
        const now = Date.now();
        for (const [key, val] of this.#cache.entries()) {
            const age = now - val.createdAt;

            if (age > this.#interval) {
                this.#cache.delete(key);
            }
        }
    }

    stopReapLoop() {
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
};

export type CacheEntry<T> = {
    createdAt: number,
    val: T,
}