import config from "@/config";
import Request from "./request";
class Auth {
  clearTokens() { Request.clearTokens(); }

  async login(credentials: { email: string; password: string }) {
    console.log(credentials);
    console.log(config.GETWAY_URL);
    const res = await Request.post(`auth/api/v1/auth/token`, credentials);
    return { success: res.success, data: res.data, error: res.message };
  }
  async logout() {
    const res = await Request.post(`auth/api/v1/auth/logout`);
    return { success: res.success, data: res.data, error: res.message };
  }
  async setTokens(tokens: { accessToken: string; refreshToken: string }, rememberMe: boolean) {
    Request.setTokens(tokens, rememberMe);
  }
}

export default Auth;