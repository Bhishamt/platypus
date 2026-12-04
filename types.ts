
// Type definitions
export interface AppConfig {
  nodeEnv: string;
  port: number;
}
export interface HealthCheck {
  status: 'ok' | 'error';
  timestamp: string;
}
