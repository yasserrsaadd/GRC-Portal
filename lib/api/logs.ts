import Request from './request';

export type AuditLogListParams = {
  page?: number;
  limit?: number;
  action?: string;
  entity?: string;
  search?: string;
  [key: string]: unknown;
};

export type AuditLogListOptions = {
  skipCache?: boolean;
};

class Logs {
  async list(params?: AuditLogListParams, options?: AuditLogListOptions) {
    const response = await Request.get('auth/api/v1/organizations/current/logs', params, {
      skipCache: options?.skipCache,
    });

    return {
      success: response.success,
      data: response.data,
      error: response.message,
    };
  }
}

export default Logs;
