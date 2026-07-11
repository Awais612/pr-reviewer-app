import { NextRequest, NextResponse } from 'next/server';
import { verifyWebhook } from '@/lib/github/webhook';
import { enqueue, QUEUE_NAMES } from '@/lib/queue/producer';

/**
 * GitHub webhook receiver. Verifies the signature, then enqueues the right job
 * for pr-reviewer-worker to process. No heavy work happens in-request — this
 * route must return quickly so GitHub doesn't time out.
 *
 * Subscribed events (configured on the GitHub App):
 *   - pull_request (opened, synchronize) -> risk analysis
 *   - push (to default branch)           -> changelog generation
 */
export async function POST(req: NextRequest) {
  const payload = await req.text();
  const signature = req.headers.get('x-hub-signature-256');

  if (!(await verifyWebhook(payload, signature))) {
    return NextResponse.json({ error: 'invalid signature' }, { status: 401 });
  }

  const event = req.headers.get('x-github-event');
  const body = JSON.parse(payload);

  switch (event) {
    case 'pull_request': {
      if (body.action === 'opened' || body.action === 'synchronize') {
        await enqueue(QUEUE_NAMES.analyzePR, 'analyze-pr', {
          repo: body.repository?.full_name,
          prNumber: body.pull_request?.number,
        });
      }
      break;
    }
    case 'push': {
      const defaultBranch = body.repository?.default_branch;
      if (body.ref === `refs/heads/${defaultBranch}`) {
        await enqueue(QUEUE_NAMES.generateChangelog, 'generate-changelog', {
          repo: body.repository?.full_name,
          before: body.before,
          after: body.after,
        });
      }
      break;
    }
    default:
      // Unhandled event — acknowledge so GitHub stops retrying.
      break;
  }

  return NextResponse.json({ ok: true });
}
