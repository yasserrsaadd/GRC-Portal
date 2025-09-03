export interface Member {
  id: string;
  name: string;
  email: string;
}

export interface Access {
  id: string;
  level: string;
}

export async function fetchCompanyMembers(token: string): Promise<Member[]> {
  const res = await fetch('/api/company/members', {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error('Failed to fetch company members');
  return res.json();
}

export async function fetchCompanyAccess(token: string): Promise<Access[]> {
  const res = await fetch('/api/company/access', {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error('Failed to fetch company access');
  return res.json();
}
