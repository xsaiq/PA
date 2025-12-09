export interface TenantUserDto {
  id?: string;
  name?: string | null;
  username?: string | null;
  email?: string | null;
  isSuspended?: boolean | null;
  roles?: Array<{ id?: string; name?: string }>;
}
