import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import type { TenantUserDto } from "../types/tenant-user-dto";
import { useEffect } from "react";

export const createTenantUserSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  username: z
    .string()
    .min(2, { message: "Username must be at least 2 characters." }),
  email: z.email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
  roleIds: z.array(z.string()).optional(),
});

export const editTenantUserSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  username: z
    .string()
    .min(2, { message: "Username must be at least 2 characters." }),
  email: z.email({ message: "Invalid email address." }),
  roleIds: z.array(z.string()).optional(),
});

export const updateTenantUserRolesSchema = z.object({
  roleIds: z
    .array(z.string())
    .min(1, { message: "At least one role must be selected." }),
});

export type CreateTenantUserFormValues = z.infer<typeof createTenantUserSchema>;
export type EditTenantUserFormValues = z.infer<typeof editTenantUserSchema>;
export type UpdateTenantUserRolesFormValues = z.infer<
  typeof updateTenantUserRolesSchema
>;

export function useCreateTenantUserForm() {
  return useForm<CreateTenantUserFormValues>({
    resolver: zodResolver(createTenantUserSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      roleIds: [],
    },
  });
}

export function useEditTenantUserForm(user?: TenantUserDto) {
  const form = useForm<EditTenantUserFormValues>({
    resolver: zodResolver(editTenantUserSchema),
    defaultValues: { name: "", username: "", email: "", roleIds: [] },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name ?? "",
        username: user.username ?? "",
        email: user.email ?? "",
        roleIds: user.roles?.map((role) => role.id!).filter(Boolean) || [],
      });
    }
  }, [user, form]);

  return form;
}

export function useUpdateTenantUserRolesForm(user?: TenantUserDto) {
  const form = useForm<UpdateTenantUserRolesFormValues>({
    resolver: zodResolver(updateTenantUserRolesSchema),
    defaultValues: { roleIds: [] },
  });

  useEffect(() => {
    if (user && user.roles) {
      form.reset({
        roleIds: user.roles.map((role) => role.id!).filter(Boolean),
      });
    }
  }, [user, form]);

  return form;
}
