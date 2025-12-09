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
import type { CreateRoleFormValues } from "../types";
import { PermissionSelector } from "./permission-selector";

interface CreateRoleFormProps {
  form: UseFormReturn<CreateRoleFormValues>;
  onSubmit: (data: CreateRoleFormValues) => void;
  loading?: boolean;
  submitLabel?: string;
  showCancelButton?: boolean;
  onCancel?: () => void;
}

export function CreateRoleForm({
  form,
  onSubmit,
  loading,
  submitLabel = "Create",
  showCancelButton = true,
  onCancel,
}: CreateRoleFormProps) {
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
                <Input placeholder="Role name" {...field} disabled={loading} />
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
          name="permissionIds"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Permissions</FormLabel>
              <FormControl>
                <PermissionSelector
                  selectedPermissionIds={field.value}
                  onPermissionChange={field.onChange}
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
