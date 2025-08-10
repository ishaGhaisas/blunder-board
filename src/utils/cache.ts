type CacheEntry<T> = {
    data: T;
    timestamp: number;
    ttl: number; // time to live in milliseconds
  };
  
  class SimpleCache {
    private cache = new Map<string, CacheEntry<any>>();
  
    set<T>(key: string, data: T, ttlMinutes: number = 30): void {
      const ttl = ttlMinutes * 60 * 1000; // convert to milliseconds
      this.cache.set(key, {
        data,
        timestamp: Date.now(),
        ttl,
      });
    }
  
    get<T>(key: string): T | null {
      const entry = this.cache.get(key);
      if (!entry) return null;
  
      const isExpired = Date.now() - entry.timestamp > entry.ttl;
      if (isExpired) {
        this.cache.delete(key);
        return null;
      }
  
      return entry.data;
    }
  
    clear(): void {
      this.cache.clear();
    }
  
    size(): number {
      return this.cache.size;
    }
  }
  
  // Create a singleton instance
  export const cache = new SimpleCache();
  
  // Cache keys
  export const CACHE_KEYS = {
    games: (username: string, max: number) => `games:${username}:${max}`,
    stats: (username: string, max: number) => `stats:${username}:${max}`,
  } as const;