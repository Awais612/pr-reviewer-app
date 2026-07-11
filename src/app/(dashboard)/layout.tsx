import { ReactNode } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { auth, signOut } from '@/lib/auth';

/** Authed dashboard shell: sidebar nav + user menu. Tailwind-only layout. */
export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect('/signin');

  const { name, email, image } = session.user;

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 shrink-0 flex-col border-r border-zinc-200 px-4 py-6 dark:border-zinc-800">
        <Link href="/repos" className="px-2 text-lg font-semibold">
          PR Reviewer
        </Link>
        <nav className="mt-8 flex flex-col gap-1 text-sm">
          <Link
            href="/repos"
            className="rounded-lg px-2 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Repositories
          </Link>
          <Link
            href="/settings"
            className="rounded-lg px-2 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
          >
            Settings
          </Link>
        </nav>
        <div className="mt-auto flex items-center gap-3 px-2 pt-6">
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element -- avatar host varies by provider
            <img
              src={image}
              alt=""
              className="h-8 w-8 rounded-full"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-xs font-medium dark:bg-zinc-700">
              {(name ?? email ?? '?').slice(0, 1).toUpperCase()}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{name ?? email}</p>
            <form
              action={async () => {
                'use server';
                await signOut({ redirectTo: '/signin' });
              }}
            >
              <button
                type="submit"
                className="text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </aside>
      <main className="flex-1 px-8 py-8">{children}</main>
    </div>
  );
}
