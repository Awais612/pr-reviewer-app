import type { ChangelogEntry, PullRequest, Repo } from '@/types';

/**
 * Fixtures backing the data layer while the worker/Supabase pipeline is built.
 * Shapes mirror the Supabase schema via the shared domain types.
 */

export const repos: Repo[] = [
  {
    id: 'repo_1',
    fullName: 'acme/storefront',
    defaultBranch: 'main',
    provider: 'claude',
    connectedAt: '2026-06-28T10:15:00Z',
  },
  {
    id: 'repo_2',
    fullName: 'acme/billing-service',
    defaultBranch: 'main',
    provider: 'ollama',
    connectedAt: '2026-07-02T08:40:00Z',
  },
  {
    id: 'repo_3',
    fullName: 'awais/pr-reviewer-app',
    defaultBranch: 'main',
    provider: 'ollama',
    connectedAt: '2026-07-05T19:05:00Z',
  },
];

export const pullRequests: PullRequest[] = [
  {
    id: 'pr_101',
    repoId: 'repo_1',
    number: 342,
    title: 'Add Stripe webhook handler for subscription renewals',
    author: 'jkhan',
    riskLevel: 'high',
    riskScore: 82,
    riskSummary:
      'Large diff (1,240 lines) touching payment config and webhook auth with no new tests. Retry logic diverges from the idempotency pattern used elsewhere in billing.',
    status: 'analyzed',
    createdAt: '2026-07-10T14:22:00Z',
  },
  {
    id: 'pr_102',
    repoId: 'repo_1',
    number: 341,
    title: 'Fix flaky cart total rounding on locale change',
    author: 'mrivera',
    riskLevel: 'low',
    riskScore: 12,
    riskSummary:
      'Small, focused diff with a regression test. Matches existing currency-handling conventions.',
    status: 'analyzed',
    createdAt: '2026-07-09T09:10:00Z',
  },
  {
    id: 'pr_103',
    repoId: 'repo_1',
    number: 340,
    title: 'Migrate product search to new indexing pipeline',
    author: 'jkhan',
    riskLevel: 'medium',
    riskScore: 55,
    riskSummary:
      'Touches a critical search path and adds a DB migration, but includes tests and a rollback note. Naming drifts from the repository’s service-layer conventions.',
    status: 'analyzed',
    createdAt: '2026-07-08T16:45:00Z',
  },
  {
    id: 'pr_104',
    repoId: 'repo_1',
    number: 343,
    title: 'Bump dependencies and clean up lint warnings',
    author: 'dependabot[bot]',
    riskLevel: null,
    riskScore: null,
    riskSummary: null,
    status: 'pending',
    createdAt: '2026-07-11T07:00:00Z',
  },
  {
    id: 'pr_201',
    repoId: 'repo_2',
    number: 88,
    title: 'Refactor invoice PDF generation into worker job',
    author: 'sthomas',
    riskLevel: 'medium',
    riskScore: 48,
    riskSummary:
      'Moves logic across process boundaries; queue payload lacks a schema version. Tests updated but no PR description provided.',
    status: 'analyzed',
    createdAt: '2026-07-10T11:30:00Z',
  },
  {
    id: 'pr_202',
    repoId: 'repo_2',
    number: 87,
    title: 'Add currency rounding table for JPY and KRW',
    author: 'mrivera',
    riskLevel: 'low',
    riskScore: 8,
    riskSummary:
      'Data-only change with table-driven tests covering both currencies.',
    status: 'analyzed',
    createdAt: '2026-07-07T13:12:00Z',
  },
  {
    id: 'pr_203',
    repoId: 'repo_2',
    number: 89,
    title: 'Rewrite auth middleware to support API keys',
    author: 'ahmedb',
    riskLevel: 'high',
    riskScore: 90,
    riskSummary:
      'Modifies authentication for every route. Removes an existing rate-limit check and adds no tests for the new key-validation path.',
    status: 'analyzed',
    createdAt: '2026-07-11T18:55:00Z',
  },
  {
    id: 'pr_301',
    repoId: 'repo_3',
    number: 12,
    title: 'Scaffold webhook receiver and queue producer',
    author: 'awais',
    riskLevel: null,
    riskScore: null,
    riskSummary: null,
    status: 'error',
    createdAt: '2026-07-06T20:18:00Z',
  },
];

export const changelogEntries: ChangelogEntry[] = [
  {
    id: 'cl_1',
    repoId: 'repo_1',
    category: 'feature',
    summary: 'Customers can now save multiple shipping addresses at checkout.',
    prNumber: 335,
    mergedAt: '2026-07-09T15:00:00Z',
  },
  {
    id: 'cl_2',
    repoId: 'repo_1',
    category: 'fix',
    summary: 'Cart totals no longer drift by a cent when switching locales.',
    prNumber: 341,
    mergedAt: '2026-07-09T12:20:00Z',
  },
  {
    id: 'cl_3',
    repoId: 'repo_1',
    category: 'breaking',
    summary:
      'The legacy /api/v1/products endpoint has been removed; use /api/v2/products.',
    prNumber: 330,
    mergedAt: '2026-07-05T10:00:00Z',
  },
  {
    id: 'cl_4',
    repoId: 'repo_1',
    category: 'chore',
    summary: 'Upgraded Node runtime to 22 LTS across all deployments.',
    prNumber: 328,
    mergedAt: '2026-07-05T09:30:00Z',
  },
  {
    id: 'cl_5',
    repoId: 'repo_1',
    category: 'feature',
    summary: 'Product search now supports typo-tolerant matching.',
    prNumber: 322,
    mergedAt: '2026-06-30T17:45:00Z',
  },
  {
    id: 'cl_6',
    repoId: 'repo_2',
    category: 'feature',
    summary: 'Invoices can be exported as PDF from the billing dashboard.',
    prNumber: 84,
    mergedAt: '2026-07-08T14:10:00Z',
  },
  {
    id: 'cl_7',
    repoId: 'repo_2',
    category: 'fix',
    summary: 'Fixed rounding for zero-decimal currencies (JPY, KRW).',
    prNumber: 87,
    mergedAt: '2026-07-08T09:00:00Z',
  },
  {
    id: 'cl_8',
    repoId: 'repo_2',
    category: 'chore',
    summary: 'Consolidated duplicate Stripe client initialisation.',
    prNumber: 82,
    mergedAt: '2026-07-03T11:25:00Z',
  },
  {
    id: 'cl_9',
    repoId: 'repo_3',
    category: 'feature',
    summary:
      'GitHub webhook receiver now verifies signatures and enqueues jobs.',
    prNumber: 12,
    mergedAt: '2026-07-07T21:00:00Z',
  },
  {
    id: 'cl_10',
    repoId: 'repo_3',
    category: 'chore',
    summary: 'Initial project scaffold with linting, formatting, and CI hooks.',
    prNumber: 1,
    mergedAt: '2026-07-05T19:30:00Z',
  },
];
