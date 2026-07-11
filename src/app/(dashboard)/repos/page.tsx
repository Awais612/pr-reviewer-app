/**
 * Connected repos + recent PRs with risk scores. Reads from Supabase (anon,
 * RLS-scoped). UI to be built in Weekend 4.
 */
export default function ReposPage() {
  return (
    <section>
      <h2 className="text-lg font-medium">Repositories</h2>
      <p className="mt-2 text-sm text-gray-500">
        Connected repos and recent PR risk assessments will appear here.
      </p>
    </section>
  );
}
