import { useForm } from "react-hook-form";

export function useCreateAsnForm() {
  return useForm<{ asn: number; name: string }>({
    defaultValues: { asn: 0, name: "" },
  });
}

export function useEditAsnForm(initial?: { asn: number; name: string } | null) {
  return useForm<{ asn: number; name: string }>({
    defaultValues: initial ?? { asn: 0, name: "" },
  });
}
