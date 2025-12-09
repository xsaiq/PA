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
import { Switch } from "~/shared/components/switches/switch";
import { LoaderCircle } from "lucide-react";
import type { UseFormReturn } from "react-hook-form";
import type { TenantFormData } from "../types";
import { MultiSelect } from "~/modules/shared/components/selects/multi-select";
import { useAsnList } from "~/modules/global-asn-registry/hooks/use-asn";
import { useMemo } from "react";

interface TenantFormProps {
  form: UseFormReturn<TenantFormData>;
  onSubmit: (data: TenantFormData) => void;
  loading?: boolean;
  submitLabel?: string;
  showCancelButton?: boolean;
  onCancel?: () => void;
  showActiveToggle?: boolean;
}

export function TenantForm({
  form,
  onSubmit,
  loading,
  submitLabel = "Create",
  showCancelButton = true,
  onCancel,
  showActiveToggle = false,
}: TenantFormProps) {
  const { data: asnData, isLoading: asnLoading } = useAsnList({
    page: 1,
    pageSize: 100,
  });

  const asnOptions = useMemo(() => {
    const items = asnData?.items ?? [];
    return items.map((asn) => ({
      label: `${asn.number} — ${asn.description}`,
      value: asn.id,
    }));
  }, [asnData?.items]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Tenant name"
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
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <textarea
                  placeholder="Description"
                  className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex min-h-[80px] w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none md:text-sm"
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
          name="contactEmail"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="contact@example.com"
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
          name="contactPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contact Phone</FormLabel>
              <FormControl>
                <Input
                  type="tel"
                  placeholder="+1 (555) 123-4567"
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
          name="asnRegistryIds"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Assign ASN Numbers</FormLabel>
              <FormControl>
                <MultiSelect
                  options={asnOptions}
                  value={field.value}
                  onValueChange={field.onChange}
                  placeholder={asnLoading ? "Loading ASNs..." : "Choose ASN numbers..."}
                  disabled={loading || asnLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {showActiveToggle && (
          <FormField
            control={form.control}
            name="isActive"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <FormLabel className="text-base">Active Status</FormLabel>
                  <div className="text-sm text-muted-foreground">
                    Enable or disable this tenant
                  </div>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    disabled={loading}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        )}

        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            disabled={loading}
            className="flex items-center justify-center gap-2 relative min-w-[72px]"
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
