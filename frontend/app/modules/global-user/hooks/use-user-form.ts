import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import type { UserDto } from "../types/user-dto";
import { useEffect } from "react";

export const createUserSchema = z.object({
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

export const editUserSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  username: z
    .string()
    .min(2, { message: "Username must be at least 2 characters." }),
  email: z.email({ message: "Invalid email address." }),
  roleIds: z.array(z.string()).optional(),
});

export const updateUserRolesSchema = z.object({
  roleIds: z
    .array(z.string())
    .min(1, { message: "At least one role must be selected." }),
});

export type CreateUserFormValues = z.infer<typeof createUserSchema>;
export type EditUserFormValues = z.infer<typeof editUserSchema>;
export type UpdateUserRolesFormValues = z.infer<typeof updateUserRolesSchema>;

export function useCreateUserForm() {
  return useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      roleIds: [],
    },
  });
}

export function useEditUserForm(user?: UserDto) {
  const form = useForm<EditUserFormValues>({
    resolver: zodResolver(editUserSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      roleIds: [],
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        name: user.name,
        username: user.username || "",
        email: user.email || "",
        roleIds: user.roles?.map((role) => role.id!).filter(Boolean) || [],
      });
    }
  }, [user, form]);

  return form;
}

export function useUpdateUserRolesForm(user?: UserDto) {
  const form = useForm<UpdateUserRolesFormValues>({
    resolver: zodResolver(updateUserRolesSchema),
    defaultValues: {
      roleIds: [],
    },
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
