// Job queue configuration
export interface QueueConfig {
  name: string;
  concurrency: number;
  attempts: number;
  backoff: 'fixed' | 'exponential';
  delay?: number;
  removeOnComplete?: number;
  removeOnFail?: number;
}