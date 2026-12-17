
// Cache configuration
export interface CacheConfig {
  ttl: number;
  maxSize: number;
  policy: 'lru' | 'lfu' | 'fifo';
}
