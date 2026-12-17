
// Middleware types
export interface MiddlewareContext {
  requestId: string;
  startTime: number;
  userId?: string;
}
export type MiddlewareNext = () => Promise<void>;
