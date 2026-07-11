import { Queue } from 'bullmq';
import { getConnection } from '@/lib/queue/connection';

/**
 * Queue producer. The app only ADDS jobs; pr-reviewer-worker consumes them.
 * Keep these names in sync with the worker's consumer definitions.
 */
export const QUEUE_NAMES = {
  analyzePR: 'analyze-pr',
  generateChangelog: 'generate-changelog',
  indexRepo: 'index-repo',
} as const;

export type QueueName = (typeof QUEUE_NAMES)[keyof typeof QUEUE_NAMES];

const queues = new Map<QueueName, Queue>();

export function getQueue(name: QueueName): Queue {
  let queue = queues.get(name);
  if (!queue) {
    queue = new Queue(name, { connection: getConnection() });
    queues.set(name, queue);
  }
  return queue;
}

export async function enqueue<T>(
  name: QueueName,
  jobName: string,
  data: T,
): Promise<void> {
  await getQueue(name).add(jobName, data, {
    attempts: 3,
    backoff: { type: 'exponential', delay: 5_000 },
    removeOnComplete: 1_000,
    removeOnFail: 5_000,
  });
}
