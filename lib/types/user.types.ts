export interface UserRole {
  id: number;
  name: string;
  description: string | null;
  status: 'active' | 'inactive';
}

export interface UserSettings {
  two_factor_authentication?: boolean;
  [key: string]: unknown;
}

export interface Organization {
  id: number;
  name: string;
  email: string;
  region: string | null;
  country: string;
  sectors: string[];
  employees_range: string;
  locations_range: string;
  assets_range: string | null;
  logo: string | null;
  settings: Record<string, unknown>;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
  holding_id: number | null;
}

export interface CurrentUser {
  id: number;
  name: string;
  position: string | null;
  about: string | null;
  email: string;
  phone: string;
  country: string;
  profile_image: string | null;
  settings: UserSettings;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
  organization: Organization;
  roles: UserRole[];
  permissions: string[];
}

export interface CurrentUserResponse {
  user: CurrentUser;
}

// Types for users list API
export interface CompanyUser {
  id: number;
  name: string;
  position: string | null;
  about: string | null;
  email: string;
  phone: string | null;
  country: string | null;
  profile_image: string | null;
  settings: UserSettings;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
  organization_id: number;
}

export interface Pagination {
  page: number;
  total_pages: number;
}

export interface UsersListResponse {
  users: CompanyUser[];
  pagination: Pagination;
}

export interface OrganizationUser {
  id: number;
  name: string;
  position: string | null;
  about: string | null;
  email: string;
  phone: string | null;
  country: string | null;
  profile_image: string | null;
  settings: UserSettings;
  status: 'active' | 'inactive';
  created_at: string;
  updated_at: string;
  organization_id: number;
  roles: UserRole[];
  permissions: string[];
}

export interface UsersResponse {
  users: OrganizationUser[];
  pagination: {
    page: number;
    total_pages: number;
  };
}

export interface UserFilters {
  page?: number;
  include_roles?: boolean;
  include_permissions?: boolean;
  status?: 'active' | 'inactive';
  search?: string;
}

export interface OrganizationUserState {
  users: OrganizationUser[];
  currentUser: OrganizationUser | null;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  pagination: {
    page: number;
    total_pages: number;
  };
  filters: UserFilters;
}
