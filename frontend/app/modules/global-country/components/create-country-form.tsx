import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "~/shared/components/forms/form";
import { Input } from "~/shared/components/inputs/input";
import { Button } from "~/shared/components/buttons/button";
import { LoaderCircle } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";
import type { CreateCountryFormValues } from "../hooks/use-country-form";

interface CreateCountryFormProps {
  form: UseFormReturn<CreateCountryFormValues>;
  onSubmit: (data: CreateCountryFormValues) => void;
  loading?: boolean;
  submitLabel?: string;
  showCancelButton?: boolean;
  onCancel?: () => void;
}

export function CreateCountryForm({
  form,
  onSubmit,
  loading,
  submitLabel = "Create Country",
  showCancelButton = true,
  onCancel,
}: CreateCountryFormProps) {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Country Name"
                  {...field}
                  disabled={loading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country Code</FormLabel>
              <FormControl>
                <Input
                  placeholder="Country Code"
                  {...field}
                  disabled={loading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 relative min-w-[100px]"
          >
            <span className={loading ? "opacity-0" : ""}>{submitLabel}</span>
            {loading && (
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <LoaderCircle className="h-4 w-4 animate-spin" />
              </span>
            )}
          </Button>
          {showCancelButton && (
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={onCancel}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Form>
  );
}
