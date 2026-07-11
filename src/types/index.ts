/**
 * Shared domain types. These mirror the Supabase schema (owned by
 * pr-reviewer-worker) and the job payloads exchanged over the queue.
 */

export type RiskLevel = 'low' | 'medium' | 'high';

export interface Repo {
  id: string;
  fullName: string; // e.g. "owner/name"
  defaultBranch: string;
  provider: 'ollama' | 'claude';
  connectedAt: string;
}

export interface PullRequest {
  id: string;
  repoId: string;
  number: number;
  title: string;
  author: string;
  riskLevel: RiskLevel | null;
  riskScore: number | null;
  riskSummary: string | null;
  status: 'pending' | 'analyzed' | 'error';
  createdAt: string;
}

export type ChangelogCategory = 'feature' | 'fix' | 'chore' | 'breaking';

export interface ChangelogEntry {
  id: string;
  repoId: string;
  category: ChangelogCategory;
  summary: string;
  prNumber: number;
  mergedAt: string;
}
