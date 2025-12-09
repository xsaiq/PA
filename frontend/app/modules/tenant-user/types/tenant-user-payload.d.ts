export interface CreateTenantUserPayload {
  name: string;
  username: string;
  email: string;
  password: string;
  roleIds: string[];
}

export interface UpdateTenantUserPayload {
  name?: string;
  username?: string;
  email?: string;
  roleIds?: string[];
}
