import APIClient from './client';
import Auth from './auth';
let client: APIClient | null = null;

function getApi() {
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


export {
  getApi,
  Auth,
}