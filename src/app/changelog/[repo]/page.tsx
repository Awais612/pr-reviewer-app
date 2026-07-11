/**
 * Public per-repo changelog page. Auto-generated entries (Feature / Fix /
 * Chore / Breaking) from merged PRs. Reads from Supabase (anon). Built in
 * Weekend 2.
 */
export default async function ChangelogPage({
  params,
}: {
  params: Promise<{ repo: string }>;
}) {
  const { repo } = await params;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Changelog — {repo}</h1>
      <p className="mt-2 text-sm text-gray-500">
        Auto-generated changelog entries will appear here.
      </p>
    </div>
  );
}
