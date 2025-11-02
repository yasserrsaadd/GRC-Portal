import Request from './request';

export type RoleListParams = {
  page?: number;
  limit?: number;
  include_permissions?: boolean;
  include_users?: boolean;
  include_metadata?: boolean;
  [key: string]: unknown;
};

export type UpdateRolePermissionsPayload = {
  id: number | string;
  scope?: string;
}[];

class Roles {
  async list(params?: RoleListParams) {
    const res = await Request.get('auth/api/v1/roles', params);
    return { success: res.success, data: res.data, error: res.message };
  }

  async get(roleId: string | number, params?: { include_permissions?: boolean }) {
    const res = await Request.get(`auth/api/v1/roles/${roleId}`, params);
    return { success: res.success, data: res.data, error: res.message };
  }

  async getPermissions(roleId: string | number) {
    const res = await Request.get(`auth/api/v1/roles/${roleId}/permissions`);
    return { success: res.success, data: res.data, error: res.message };
  }

  async updatePermissions(roleId: string | number, permissions: UpdateRolePermissionsPayload) {
    const res = await Request.put(`auth/api/v1/roles/${roleId}/permissions`, { permissions });
    return { success: res.success, data: res.data, error: res.message };
  }
}

export default Roles;
