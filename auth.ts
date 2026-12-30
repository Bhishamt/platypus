// Authentication configuration
export interface AuthConfig {
  secret: string;
  expiresIn: string;
  issuer: string;
  audience: string;
  algorithm: 'HS256' | 'HS384' | 'HS512' | 'RS256';
  saltRounds?: number;
}