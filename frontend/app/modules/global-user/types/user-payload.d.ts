export interface CreateUserPayload {
  name: string;
  username: string;
  email: string;
  password: string;
  roleIds?: string[];
}

export interface UpdateUserPayload {
  name: string;
  username: string;
  email: string;
  roleIds?: string[];
}
