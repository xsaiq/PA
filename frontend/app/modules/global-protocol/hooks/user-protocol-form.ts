import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import type { ProtocolDto } from "../types/protocol-dto";
import { useEffect } from "react";

export const protocolSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Protocol name must be at least 2 characters." }),
});

export type CreateProtocolFormValues = z.infer<typeof protocolSchema>;
export type EditProtocolFormValues = z.infer<typeof protocolSchema>;

export function useCreateProtocolForm() {
  return useForm<CreateProtocolFormValues>({
    resolver: zodResolver(protocolSchema),
    defaultValues: {
      name: "",
    },
  });
}

export function useEditProtocolForm(protocol?: ProtocolDto) {
  const form = useForm<EditProtocolFormValues>({
    resolver: zodResolver(protocolSchema),
    defaultValues: {
      name: "",
    },
  });

  useEffect(() => {
    if (protocol) {
      form.reset({
        name: protocol.name,
      });
    }
  }, [protocol, form]);

  return form;
}
