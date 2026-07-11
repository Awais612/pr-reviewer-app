import { ReactNode } from 'react';

/**
 * Layout for authed dashboard routes. A nav shell / auth guard will live here
 * once the auth flow is wired (Weekend 4). Placeholder for now.
 */
export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <header className="mb-8">
        <h1 className="text-xl font-semibold">PR Reviewer</h1>
      </header>
      <main>{children}</main>
    </div>
  );
}
