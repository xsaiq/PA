import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import z from "zod";
import type { CountryDto } from "../types/country-dto";

export const countrySchema = z.object({
  name: z
    .string()
    .min(2, { message: "Country name must be at least 2 characters." }),
  code: z
    .string()
    .min(2, { message: "Country code must be at least 2 characters." })
    .max(3, { message: "Country code must be at most 3 characters." }),
});

export type CreateCountryFormValues = z.infer<typeof countrySchema>;
export type EditCountryFormValues = z.infer<typeof countrySchema>;

export function useCreateCountryForm() {
  return useForm<CreateCountryFormValues>({
    resolver: zodResolver(countrySchema),
    defaultValues: {
      name: "",
      code: "",
    },
  });
}

export function useEditCountryForm(country: CountryDto | null) {
  const form = useForm<EditCountryFormValues>({
    resolver: zodResolver(countrySchema),
    defaultValues: {
      name: "",
      code: "",
    },
  });

  useEffect(() => {
    if (country) {
      form.reset({
        name: country.name,
        code: country.code,
      });
    }
  }, [country, form]);

  return form;
}
