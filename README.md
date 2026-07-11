# pr-reviewer-app

Next.js dashboard and GitHub integration for the **AI PR Reviewer & Changelog Bot** — the user-facing half of the product. It handles GitHub OAuth install, receives webhooks, enqueues background jobs, and renders the dashboard and public changelog pages.

Heavy AI work (repo indexing, risk analysis, changelog generation) runs in the companion worker: [`pr-reviewer-worker`](https://github.com/Awais612/pr-reviewer-worker).

## What it does

- **GitHub OAuth App** — install-by-user flow so the bot can watch a repo's PRs.
- **Webhook receiver** — listens for `pull_request` (opened, synchronize) and `push` (merge-to-main) events and enqueues jobs onto BullMQ; no heavy work happens in-request.
- **Dashboard** — connected repos, recent PRs with risk scores, changelog history, and per-repo settings (enabled checks, notifications, LLM provider, BYOK key).
- **Public changelog** — per-repo changelog page generated from merged PRs.

## Tech stack

| Layer            | Choice                                                 |
| ---------------- | ------------------------------------------------------ |
| Framework        | Next.js (App Router)                                   |
| Styling          | Tailwind (layout) + MUI (data-heavy components)        |
| Auth             | Auth.js — GitHub (repo access) + Google (easy sign-up) |
| Database         | Supabase (Postgres)                                    |
| Queue (producer) | BullMQ + Upstash Redis                                 |
| GitHub API       | Octokit                                                |
| Hosting          | Vercel                                                 |

## Architecture

```
GitHub ──webhook──▶ Next.js API route ──enqueue──▶ Upstash Redis (BullMQ)
                          │                                  │
                          ▼                                  ▼
                     Supabase (Postgres) ◀──results── pr-reviewer-worker
```

The app is a **queue producer only** — it validates and enqueues jobs. The worker consumes them, calls the LLM provider, and writes results back to Supabase, which the dashboard reads.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in Supabase, GitHub OAuth, Redis, Auth.js secrets
npm run dev
```

## Environment

See `.env.example` for the full list. Key groups: Supabase URL/keys, GitHub OAuth App client ID/secret + webhook secret, Upstash Redis URL, and Auth.js secret.

## Related

- [`pr-reviewer-worker`](https://github.com/Awais612/pr-reviewer-worker) — background worker (indexing, risk analysis, changelog generation)
