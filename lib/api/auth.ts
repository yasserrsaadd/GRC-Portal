'use client';

import APIClient from "./client";

class Auth extends APIClient {
  token: string | null = null;  
  constructor() {
    super({ baseURL: process.env.NEXT_PUBLIC_AUTH_URL || 'http://localhost:3000' });
  }
  clearTokens() { this.token = null; }

  async login(credentials: { email: string; password: string }) {
    const res = await this.post(`/auth/token`, credentials);
    return { success: res.success, data: res.data, error: res.message };
  }
  async logout() {
    const res = await this.post(`/auth/logout`);
    return { success: res.success, data: res.data, error: res.message };
  }
}
const auth = new Auth();
export default auth;