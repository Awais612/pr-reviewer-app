import { createClient } from '@supabase/supabase-js';
import { clientEnv } from '@/lib/env';

/**
 * Read-only Supabase client (anon key). The app never writes — all writes
 * happen in pr-reviewer-worker. Row Level Security governs what each signed-in
 * user can read, so this key is safe to use in the browser.
 *
 * Do NOT add the service-role key to this app. See .env.example.
 */
export const supabase = createClient(
  clientEnv.NEXT_PUBLIC_SUPABASE_URL,
  clientEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);
