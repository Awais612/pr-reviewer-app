import { Webhooks } from '@octokit/webhooks';
import { env } from '@/lib/env';

/**
 * Verifies incoming GitHub webhook signatures (HMAC SHA-256) against the shared
 * secret. Never trust a webhook payload that fails this check.
 */
export const webhooks = new Webhooks({ secret: env.GITHUB_WEBHOOK_SECRET });

export async function verifyWebhook(
  payload: string,
  signature: string | null,
): Promise<boolean> {
  if (!signature) return false;
  return webhooks.verify(payload, signature);
}
