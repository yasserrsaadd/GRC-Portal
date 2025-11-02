import Request from './request';

export type GetComponentsTreeParams = {
  include_permissions?: boolean;
  [key: string]: unknown;
};

class Components {
  async getTree(params?: GetComponentsTreeParams) {
    const res = await Request.get('auth/api/v1/components/tree', params);
    return { success: res.success, data: res.data, error: res.message };
  }
}

export default Components;
