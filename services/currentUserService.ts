import { CurrentUserResponse } from '@/lib/types/user';

const API_BASE_URL = process.env.NEXT_PUBLIC_AUTH_URL;

/**
 * Fetch current user data with permissions, roles and organization
 */
export const getCurrentUser = async (accessToken: string): Promise<CurrentUserResponse> => {
  const response = await fetch(
    `${API_BASE_URL}/users/current?include_permissions=true&include_roles=true&include_organization=true`,
    {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch user data: ${response.status} ${response.statusText}`);
  }

  return response.json();
};