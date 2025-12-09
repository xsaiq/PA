export interface CreateRolePayload {
  name: string;
  description?: string;
  permissionIds: string[];
}

export interface UpdateRolePayload {
  name: string;
  description?: string;
  permissionIds: string[];
}

// Form types that match the schemas
export type CreateRoleFormValues = CreateRolePayload;
export type EditRoleFormValues = UpdateRolePayload;
