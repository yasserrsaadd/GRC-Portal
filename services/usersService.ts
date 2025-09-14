import { UsersListResponse } from '@/lib/types/user';

const API_BASE_URL = process.env.NEXT_PUBLIC_AUTH_URL;

/**
 * Fetch all company users with a high limit to get all users
 */
export const getAllUsers = async (accessToken: string, limit: number = 1000): Promise<UsersListResponse> => {
  const response = await fetch(
    `${API_BASE_URL}/users?limit=${limit}`,
    {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch users: ${response.status} ${response.statusText}`);
  }

  return response.json();
};