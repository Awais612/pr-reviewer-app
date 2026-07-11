import type { ChangelogEntry, PullRequest, Repo } from '@/types';
import { changelogEntries, pullRequests, repos } from './mock';

/**
 * Data-access layer for the dashboard and changelog pages. Currently backed by
 * mock fixtures; these functions keep the exact signatures the Supabase-backed
 * implementations will have, so swapping in real queries touches only this
 * module.
 */

export async function getRepos(): Promise<Repo[]> {
  return repos;
}

export async function getRepo(id: string): Promise<Repo | null> {
  return repos.find((r) => r.id === id) ?? null;
}

export async function getPullRequests(repoId: string): Promise<PullRequest[]> {
  return pullRequests
    .filter((pr) => pr.repoId === repoId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getChangelog(
  repoFullName: string,
): Promise<ChangelogEntry[]> {
  const repo = repos.find((r) => r.fullName === repoFullName);
  if (!repo) return [];
  return changelogEntries
    .filter((e) => e.repoId === repo.id)
    .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt));
}

/** Resolve a repo by its full name (used by the public changelog route). */
export async function getRepoByFullName(
  fullName: string,
): Promise<Repo | null> {
  return repos.find((r) => r.fullName === fullName) ?? null;
}
