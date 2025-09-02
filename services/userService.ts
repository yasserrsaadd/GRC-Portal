import { OrganizationUser, UsersResponse, UserFilters } from '@/types';

const API_BASE_URL = 'https://auth-service-new-staging.azurewebsites.net/api/v1';

export class UserService {
  private static buildQueryParams(filters: UserFilters): string {
    const params = new URLSearchParams();
    
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.include_roles) params.append('include_roles', 'true');
    if (filters.include_permissions) params.append('include_permissions', 'true');
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);

    return params.toString();
  }

  /**
   * Fetch users from the organization
   */
  static async fetchUsers(
    organizationId: number,
    filters: UserFilters = {},
    token?: string
  ): Promise<UsersResponse> {
    const queryParams = this.buildQueryParams(filters);
    const url = `${API_BASE_URL}/organizations/${organizationId}/users${queryParams ? `?${queryParams}` : ''}`;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch users: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Fetch a specific user by ID
   */
  static async fetchUserById(
    organizationId: number,
    userId: number,
    includeRoles = true,
    includePermissions = true,
    token?: string
  ): Promise<OrganizationUser> {
    const params = new URLSearchParams();
    if (includeRoles) params.append('include_roles', 'true');
    if (includePermissions) params.append('include_permissions', 'true');

    const url = `${API_BASE_URL}/organizations/${organizationId}/users/${userId}${params.toString() ? `?${params.toString()}` : ''}`;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch user: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Update user information
   */
  static async updateUser(
    organizationId: number,
    userId: number,
    userData: Partial<OrganizationUser>,
    token?: string
  ): Promise<OrganizationUser> {
    const url = `${API_BASE_URL}/organizations/${organizationId}/users/${userId}`;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method: 'PUT',
      headers,
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`Failed to update user: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Delete a user
   */
  static async deleteUser(
    organizationId: number,
    userId: number,
    token?: string
  ): Promise<void> {
    const url = `${API_BASE_URL}/organizations/${organizationId}/users/${userId}`;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method: 'DELETE',
      headers,
    });

    if (!response.ok) {
      throw new Error(`Failed to delete user: ${response.statusText}`);
    }
  }

  /**
   * Create a new user
   */
  static async createUser(
    organizationId: number,
    userData: Partial<OrganizationUser>,
    token?: string
  ): Promise<OrganizationUser> {
    const url = `${API_BASE_URL}/organizations/${organizationId}/users`;

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`Failed to create user: ${response.statusText}`);
    }

    return response.json();
  }
}
