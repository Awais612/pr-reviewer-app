import { notFound } from 'next/navigation';
import { getChangelog, getRepoByFullName } from '@/lib/data';
import { CategoryChip } from '@/components/CategoryChip';
import type { ChangelogEntry } from '@/types';

const dateFmt = new Intl.DateTimeFormat('en', { dateStyle: 'long' });

function groupByDay(entries: ChangelogEntry[]): Map<string, ChangelogEntry[]> {
  const groups = new Map<string, ChangelogEntry[]>();
  for (const entry of entries) {
    const day = entry.mergedAt.slice(0, 10);
    const list = groups.get(day) ?? [];
    list.push(entry);
    groups.set(day, list);
  }
  return groups;
}

/**
 * Public per-repo changelog. The [repo] segment is the URL-encoded full name
 * (e.g. /changelog/acme%2Fstorefront). No auth — this page is shareable.
 */
export default async function ChangelogPage({
  params,
}: {
  params: Promise<{ repo: string }>;
}) {
  const { repo: slug } = await params;
  const fullName = decodeURIComponent(slug);

  const repo = await getRepoByFullName(fullName);
  if (!repo) notFound();

  const entries = await getChangelog(fullName);
  const groups = groupByDay(entries);

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-12">
      <h1 className="text-2xl font-semibold">Changelog</h1>
      <p className="mt-1 text-sm text-zinc-500">{repo.fullName}</p>

      {entries.length === 0 ? (
        <p className="mt-8 text-sm text-zinc-500">No changelog entries yet.</p>
      ) : (
        <div className="mt-10 flex flex-col gap-10">
          {[...groups.entries()].map(([day, dayEntries]) => (
            <section key={day}>
              <h2 className="text-sm font-medium text-zinc-500">
                {dateFmt.format(new Date(`${day}T00:00:00Z`))}
              </h2>
              <ul className="mt-3 flex flex-col gap-3">
                {dayEntries.map((entry) => (
                  <li key={entry.id} className="flex items-start gap-3">
                    <CategoryChip category={entry.category} />
                    <p className="text-sm leading-6">
                      {entry.summary}{' '}
                      <a
                        href={`https://github.com/${repo.fullName}/pull/${entry.prNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-zinc-400 hover:underline"
                      >
                        #{entry.prNumber}
                      </a>
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
