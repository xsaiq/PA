import { useForm } from "react-hook-form";
import type {
  CreateRoleFormValues,
  EditRoleFormValues,
} from "../types/role-payload";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const createRoleSchema = z.object({
  name: z.string().nonempty("Name is required"),
  description: z.string().optional(),
  permissionIds: z.array(z.string()).optional(),
});

const editRoleSchema = createRoleSchema;

export function useCreateTenantRoleForm() {
  return useForm<CreateRoleFormValues>({
    resolver: zodResolver(createRoleSchema) as any,
    defaultValues: { name: "", description: "", permissionIds: [] },
  });
}

export function useEditTenantRoleForm(
  defaultValues?: EditRoleFormValues | undefined
) {
  return useForm<EditRoleFormValues>({
    resolver: zodResolver(editRoleSchema) as any,
    defaultValues: defaultValues ?? {
      name: "",
      description: "",
      permissionIds: [],
    },
  });
}
