export type PermissionNode = {
  id: string;
  label: string;
  iconName?: string;
  children?: PermissionNode[];
};

export type RoleDefinition = {
  id: string;
  name: string;
  description?: string;
  iconName?: string;
  usersNumber?: number;
  highlight?: string;
  auditLog?: string;
  status?: string;
  permissionState: Record<string, boolean>;
};
