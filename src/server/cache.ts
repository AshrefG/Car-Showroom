import { env } from "@/lib/env";

/**
 * Cache abstraction: Redis when REDIS_URL is configured, otherwise an
 * in-memory Map with TTL semantics (fine for a single dev instance,
 * NOT for multi-instance production; configure Redis there).
 */
interface CacheDriver {
  get(key: string): Promise<string | null>;
  set(key: string, value: string, ttlSeconds: number): Promise<void>;
  del(key: string): Promise<void>;
}

class MemoryCache implements CacheDriver {
  private store = new Map<string, { value: string; expiresAt: number }>();

  async get(key: string) {
    const entry = this.store.get(key);
    if (!entry) return null;
    if (entry.expiresAt < Date.now()) {
      this.store.delete(key);
      return null;
    }
    return entry.value;
  }

  async set(key: string, value: string, ttlSeconds: number) {
    this.store.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
  }

  async del(key: string) {
    this.store.delete(key);
  }
}

class RedisCache implements CacheDriver {
  private client: import("ioredis").Redis;

  constructor(url: string) {
    // Lazy require keeps ioredis out of the bundle when unused.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Redis = require("ioredis") as typeof import("ioredis").default;
    this.client = new Redis(url, { maxRetriesPerRequest: 2, lazyConnect: true });
  }

  async get(key: string) {
    return this.client.get(key);
  }

  async set(key: string, value: string, ttlSeconds: number) {
    await this.client.set(key, value, "EX", ttlSeconds);
  }

  async del(key: string) {
    await this.client.del(key);
  }
}

const globalForCache = globalThis as unknown as { cacheDriver?: CacheDriver };

export const cache: CacheDriver =
  globalForCache.cacheDriver ??
  (env.REDIS_URL ? new RedisCache(env.REDIS_URL) : new MemoryCache());

globalForCache.cacheDriver = cache;

/** JSON convenience wrapper with a loader (read-through cache). */
export async function cached<T>(
  key: string,
  ttlSeconds: number,
  load: () => Promise<T>,
): Promise<T> {
  const hit = await cache.get(key).catch(() => null);
  if (hit) return JSON.parse(hit) as T;
  const value = await load();
  await cache
    .set(key, JSON.stringify(value), ttlSeconds)
    .catch(() => undefined);
  return value;
}
