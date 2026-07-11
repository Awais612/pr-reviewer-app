import Link from 'next/link';
import { notFound } from 'next/navigation';
import Chip from '@mui/material/Chip';
import { getPullRequests, getRepo } from '@/lib/data';
import { PullRequestTable } from '@/components/PullRequestTable';

/** Per-repo view: recent PRs with risk assessments. */
export default async function RepoDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const repo = await getRepo(id);
  if (!repo) notFound();

  const pullRequests = await getPullRequests(repo.id);

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-medium">{repo.fullName}</h2>
          <Chip
            label={
              repo.provider === 'claude' ? 'Claude (BYOK)' : 'Ollama (local)'
            }
            size="small"
            variant="outlined"
          />
        </div>
        <Link
          href={`/changelog/${encodeURIComponent(repo.fullName)}`}
          className="text-sm text-zinc-500 hover:underline"
        >
          Public changelog →
        </Link>
      </div>
      <PullRequestTable pullRequests={pullRequests} />
    </section>
  );
}
