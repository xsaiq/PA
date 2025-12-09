import type { BaseDto, PaginationDto } from "~/modules/shared/types";

export interface TenantDto extends BaseDto {
  name: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
  isActive: boolean;
  asnRegistryIds?: string[];
}

export interface CreateTenantCommand {
  name: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
  asnRegistryIds?: string[];
}

export interface UpdateTenantCommand {
  name: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
  isActive: boolean;
  asnRegistryIds?: string[];
}

export interface TenantPaginationParams {
  isActive?: boolean;
  page: number;
  pageSize: number;
  search?: string;
  sortBy?: string;
  sortDirection: "asc" | "desc";
}

export type TenantsPaginatedDto = PaginationDto<TenantDto>;

// Form types for React Hook Form
export interface TenantFormData {
  name: string;
  description: string;
  contactEmail: string;
  contactPhone: string;
  isActive?: boolean;
  asnRegistryIds?: string[];
}

// Table column sorting
export type TenantSortField =
  | "name"
  | "description"
  | "contactEmail"
  | "isActive"
  | "createdAt"
  | "updatedAt";

// Filter options
export interface TenantFilters {
  isActive?: boolean;
  search?: string;
}
