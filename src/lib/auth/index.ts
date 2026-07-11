import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';
import Google from 'next-auth/providers/google';
import { env } from '@/lib/env';

/**
 * Auth.js (NextAuth v5) config. GitHub is required — it grants the repo access
 * the bot needs. Google is an optional low-friction sign-up path.
 *
 * The Supabase adapter can be wired here once the DB schema exists; left out
 * for now so the scaffold compiles without a live database.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    GitHub({
      clientId: env.AUTH_GITHUB_ID,
      clientSecret: env.AUTH_GITHUB_SECRET,
      authorization: { params: { scope: 'read:user user:email repo' } },
    }),
    ...(env.AUTH_GOOGLE_ID && env.AUTH_GOOGLE_SECRET
      ? [
          Google({
            clientId: env.AUTH_GOOGLE_ID,
            clientSecret: env.AUTH_GOOGLE_SECRET,
          }),
        ]
      : []),
  ],
});
