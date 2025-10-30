import Request from './request';

class Permissions {
  async list() {
    const res = await Request.get('auth/api/v1/permissions');
    return { success: res.success, data: res.data, error: res.message };
  }
}

export default Permissions;
