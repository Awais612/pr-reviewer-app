import { z } from 'zod';

/**
 * Validated environment. Split into server and client so we never accidentally
 * ship a server secret into the browser bundle. Import `env` in server code and
 * `clientEnv` in components. Fails fast at boot if anything required is missing.
 */

const serverSchema = z.object({
  AUTH_SECRET: z.string().min(1),
  AUTH_URL: z.string().url().optional(),
  AUTH_GITHUB_ID: z.string().min(1),
  AUTH_GITHUB_SECRET: z.string().min(1),
  AUTH_GOOGLE_ID: z.string().optional(),
  AUTH_GOOGLE_SECRET: z.string().optional(),
  GITHUB_WEBHOOK_SECRET: z.string().min(1),
  REDIS_URL: z.string().min(1),
});

const clientSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
});

// Client vars must be referenced statically for Next.js to inline them.
const clientEnvRaw = {
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

export const clientEnv = clientSchema.parse(clientEnvRaw);

// Only parse server env on the server; on the client `process.env` lacks these.
export const env =
  typeof window === 'undefined'
    ? serverSchema.parse(process.env)
    : ({} as z.infer<typeof serverSchema>);
