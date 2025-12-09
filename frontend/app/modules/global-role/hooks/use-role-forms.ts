import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import z from "zod";
import type {
  RoleDto,
  CreateRoleFormValues,
  EditRoleFormValues,
} from "../types";

export const createRoleSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  description: z.string().optional(),
  permissionIds: z.array(z.string()),
});

export const editRoleSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  description: z.string().optional(),
  permissionIds: z.array(z.string()),
});

export function useCreateRoleForm() {
  return useForm<CreateRoleFormValues>({
    resolver: zodResolver(createRoleSchema),
    defaultValues: {
      name: "",
      description: "",
      permissionIds: [],
    },
  });
}

export function useEditRoleForm(role?: RoleDto) {
  const form = useForm<EditRoleFormValues>({
    resolver: zodResolver(editRoleSchema),
    defaultValues: {
      name: "",
      description: "",
      permissionIds: [],
    },
  });

  useEffect(() => {
    if (role) {
      form.reset({
        name: role.name,
        description: role.description || "",
        permissionIds:
          role.permissions?.map((permission) => permission.id!) || [],
      });
    }
  }, [role, form]);

  return form;
}
