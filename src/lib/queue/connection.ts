import type { ConnectionOptions } from 'bullmq';
import { env } from '@/lib/env';

/**
 * Redis connection options for BullMQ. We pass options (not a constructed
 * ioredis instance) so BullMQ uses its own bundled ioredis — avoids version
 * skew between our direct dependency and BullMQ's. `maxRetriesPerRequest: null`
 * is required by BullMQ. This module is server-only.
 */
export function getConnection(): ConnectionOptions {
  const url = new URL(env.REDIS_URL);
  return {
    host: url.hostname,
    port: Number(url.port) || 6379,
    username: url.username || undefined,
    password: url.password || undefined,
    tls: url.protocol === 'rediss:' ? {} : undefined,
    maxRetriesPerRequest: null,
  };
}
