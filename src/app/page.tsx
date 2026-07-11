import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

/** Root route: send signed-in users to the dashboard, others to sign-in. */
export default async function Home() {
  const session = await auth();
  redirect(session?.user ? '/repos' : '/signin');
}
