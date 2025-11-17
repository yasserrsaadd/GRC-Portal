import { useAuthStore } from '@/lib/stores/authStore';
import Request from './request';

class Auth {
  clearTokens() {
    Request.clearTokens();
  }

  async login(credentials: { email: string; password: string }) {
    const res = await Request.post(`auth/api/v1/auth/token`, credentials, {
      skipAuth: true, // Don't add Authorization header
      skipAuthRefresh: true, // Don't try to refresh token on 401
    });
    return {
      success: res.success,
      data: res.data,
      error: res.message || res.data?.message || (res.success ? null : 'Login failed'),
    };
  }
  async logout() {
    useAuthStore.getState().logout();
  }
  async setTokens(tokens: { accessToken: string; refreshToken: string }, rememberMe: boolean) {
    Request.setTokens(tokens, rememberMe);
  }
  async getUser() {
    const res = await Request.get(`auth/api/v1/users/current?include_organization=true`, { include_permissions: true, include_roles: true, include_organizations: true });

    return { success: res.success, data: res.data, error: res.message };
  }

  async updateUserSettings(settings: { two_factor_authentication: boolean;  }) {
    const res = await Request.put(`auth/api/v1/users/current/settings`, {settings});
    if (res.success) {
      useAuthStore.getState().updateUser({ ...useAuthStore.getState().user, settings: res.data.settings });
    }
    return { success: res.success, data: res.data, error: res.message };
  }
  async updateUserPassword(old_password: string, new_password: string ) {
    const res = await Request.put(`auth/api/v1/users/current/password`, { old_password, new_password });
    if (res.success) {
      useAuthStore.getState().logout();
    }
    console.error(res);
    return { success: res.success, data: res.data, error: res.message };
  }
  async updateUserImage(newimage: Blob) {
    const formData = new FormData();
    formData.append("file", newimage);

    const res = await Request.put(`auth/api/v1/users/current/image`, formData);
    if (res.success) {
      useAuthStore.getState().updateUser({ ...useAuthStore.getState().user, profile_image: res.data.user.profile_image });
    }
    return { success: res.success, data: res.data, error: res.message };
  }
  async updateUserData(name: string | undefined, country: string | undefined) {
    const updatedData : Record<string, any> ={};
    if (name !== undefined && name !== '' && name !== null) updatedData['name'] = name;
    if (country !== undefined && country !== '' && country !== null) updatedData['country'] = country;
    const res = await Request.patch(`auth/api/v1/users/current`, updatedData);
    if (res.success) {
      useAuthStore.getState().updateUser({ ...useAuthStore.getState().user, ...res.data.user });
    }
    return { success: res.success, data: res.data, error: res.message };
  }

  async getOrganizationCompanies() {
    const res = await Request.get(`auth/api/v1/organizations`);
    return { success: res.success, data: res.data, error: res.message };
  }
  async updateCompanyAccess(companyId: string, status: string) {
    const res = await Request.post(`auth/api/v1/organizations/${companyId}/status`, { status });
    return { success: res.success, data: res.data, error: res.message };
  }
  async updateCompany(companyId: string, company: { name: string; country: string }) {
    const res = await Request.put(`auth/api/v1/organizations/${companyId}`, company);
    return { success: res.success, data: res.data, error: res.message };
  }
  async addNewUser(user: { name: string; email: string }) {
    const editValue = {
      name: user.name,
      email: user.email,
    };
    const res = await Request.post(`auth/api/v1/organizations`, editValue);
    return { success: res.success, data: res.data, error: res.message };
  }
  async changeUserStatus(userId: string, status: 'active' | 'inactive') {
    const res = await Request.put(`auth/api/v1/users/${userId}/status`, { status });
    return { success: res.success, data: res.data, error: res.message };
  }
  async addCompanyNewUser(companyId: string, user: { name: string; email: string }) {
    const res = await Request.post(`auth/api/v1/organizations/${companyId}/users`, user);
    return { success: res.success, data: res.data, error: res.message };
  }

  async getOrginationUsers(companyId: string, page: number, rowsPerPage: number) {
    const res = await Request.get(`auth/api/v1/organizations/${companyId}/users`, {
      page,
      limit: rowsPerPage,
      include_roles: true,
    });
    return { success: res.success, data: res.data, error: res.message };
  }

  async getCurrentOrginationUsers(page: number, rowsPerPage: number) {
    const res = await Request.get(`auth/api/v1/organizations/current/users`, {
      page,
      limit: rowsPerPage,
      include_roles: true,
    });
    return { success: res.success, data: res.data, error: res.message };
  }

    async getAllUsers() {
    const res = await Request.get(`auth/api/v1/organizations/current/users`);
    return { success: res.success, data: res.data, error: res.message };
  }
  
  async deleteUser(companyId: string, userId: string) {
    const res = await Request.delete(`auth/api/v1/organizations/${companyId}/users/${userId}`);
    return { success: res.success, data: res.data, error: res.message };
  }

  async getCompanyTree() {
    const res = await Request.get(`auth/api/v1/components/tree`);
    return { success: res.success, data: res.data, error: res.message };
  }

  async getACompanyTree(companyId: string) {
    const res = await Request.get(`auth/api/v1/organizations/${companyId}/components/tree`);
    return { success: res.success, data: res.data, error: res.message };
  }

  async updateCompanyComponentAccess(companyId: string, components: any) {
    const res = await Request.put(`auth/api/v1/organizations/${companyId}/components`, {
      components,
    });
    return { success: res.success, data: res.data, error: res.message };
  }

  async getLogs(page: number, limit: number, action?: string) {
    const params = { page, limit, action, all: true };
    const res = await Request.get(`auth/api/v1/logs`, params);
    return { success: res.success, data: res.data, error: res.message };
  }

  async forgotPassword(email: string) {
    const res = await Request.post(`auth/api/v1/auth/reset-password/send-otp`, { email }, {
      skipAuth: true,         
      skipAuthRefresh: true  
    });
    return { success: res.success, data: res.data, error: res.message || res.data?.message || (res.success ? null : 'Failed to send reset password email') };
  }

  async resetPasswordOTP(email: string, otp: string) {
    const res = await Request.post(`auth/api/v1/auth/reset-password/verify-otp`, { email, otp },{
      skipAuth: true,       
      skipAuthRefresh: true  
    });
    return { success: res.success, data: res.data, error: res.message || res.data?.message || (res.success ? null : 'Failed to reset password') };
  }

  async resetPassword(email: string, new_password: string,token: string) {
    const res = await Request.post(`auth/api/v1/auth/reset-password`, { email, password: new_password, token },{
      skipAuth: true,        
      skipAuthRefresh: true  
    });
    return { success: res.success, data: res.data, error: res.message || res.data?.message || (res.success ? null : 'Failed to reset password') };
  }

  async getAllCompanyUsers() {
    const response = await Request.get(`auth/api/v1/organizations/current/users`, { limit: 1000 });
    return response.data.users;
  }

}

export default Auth;
