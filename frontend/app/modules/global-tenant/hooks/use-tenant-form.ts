import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import type { TenantDto } from "../types";
import { useEffect } from "react";

export const createTenantSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  description: z.string().min(1, { message: "Description is required." }),
  contactEmail: z.email({ message: "Invalid email address." }),
  contactPhone: z.string().min(1, { message: "Contact phone is required." }),
  asnRegistryIds: z.array(z.string()).optional(),
});

export const updateTenantSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  description: z.string().min(1, { message: "Description is required." }),
  contactEmail: z.email({ message: "Invalid email address." }),
  contactPhone: z.string().min(1, { message: "Contact phone is required." }),
  isActive: z.boolean().optional(),
  asnRegistryIds: z.array(z.string()).optional(),
});

export type CreateTenantFormValues = z.infer<typeof createTenantSchema>;
export type UpdateTenantFormValues = z.infer<typeof updateTenantSchema>;

export function useCreateTenantForm() {
  return useForm<CreateTenantFormValues>({
    resolver: zodResolver(createTenantSchema),
    defaultValues: {
      name: "",
      description: "",
      contactEmail: "",
      contactPhone: "",
      asnRegistryIds: [],
    },
  });
}

export function useUpdateTenantForm(tenant?: TenantDto) {
  const form = useForm<UpdateTenantFormValues>({
    resolver: zodResolver(updateTenantSchema),
    defaultValues: {
      name: "",
      description: "",
      contactEmail: "",
      contactPhone: "",
      isActive: true,
      asnRegistryIds: [],
    },
  });

  useEffect(() => {
    if (tenant) {
      form.reset({
        name: tenant.name,
        description: tenant.description,
        contactEmail: tenant.contactEmail,
        contactPhone: tenant.contactPhone,
        isActive: tenant.isActive,
      });
    }
  }, [tenant, form]);

  return form;
}
