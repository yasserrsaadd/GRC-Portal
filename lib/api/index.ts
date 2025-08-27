import APIClient from './client';

let client: APIClient | null = null;

export function getApi() {
  if (!client) {
    client = APIClient.getInstance({
      baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000',
      cacheEnabled: true,
      cacheTTL: 1000 * 60 * 2, // 2 minutes
      timeout: 30000,
    });
  }
  return client;
}
