
// Event types
export interface Event<T = unknown> {
  type: string;
  payload: T;
  timestamp: string;
  correlationId?: string;
}
