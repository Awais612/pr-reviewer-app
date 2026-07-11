import { redirect } from 'next/navigation';
import { auth, signIn } from '@/lib/auth';
import { env } from '@/lib/env';

/**
 * Public sign-in page. GitHub is the primary provider (grants the repo access
 * the bot needs); Google renders only when configured.
 */
export default async function SignInPage() {
  const session = await auth();
  if (session?.user) redirect('/repos');

  const googleEnabled = Boolean(env.AUTH_GOOGLE_ID && env.AUTH_GOOGLE_SECRET);

  return (
    <div className="flex flex-1 items-center justify-center px-6">
      <div className="w-full max-w-sm rounded-xl border border-zinc-200 p-8 dark:border-zinc-800">
        <h1 className="text-xl font-semibold">Sign in to PR Reviewer</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Connect your GitHub account so the bot can watch your repositories.
        </p>
        <div className="mt-6 flex flex-col gap-3">
          <form
            action={async () => {
              'use server';
              await signIn('github', { redirectTo: '/repos' });
            }}
          >
            <button
              type="submit"
              className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
            >
              Continue with GitHub
            </button>
          </form>
          {googleEnabled && (
            <form
              action={async () => {
                'use server';
                await signIn('google', { redirectTo: '/repos' });
              }}
            >
              <button
                type="submit"
                className="w-full rounded-lg border border-zinc-300 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                Continue with Google
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
