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
import type { CreateUserFormValues } from "../hooks/use-user-form";
import { MultiSelect } from "~/modules/shared/components/selects/multi-select";
import { useRolesPagination } from "~/modules/global-role/hooks/use-role";
import { useMemo } from "react";

interface CreateUserFormProps {
  form: UseFormReturn<CreateUserFormValues>;
  onSubmit: (data: CreateUserFormValues) => void;
  loading?: boolean;
  submitLabel?: string;
  showCancelButton?: boolean;
  onCancel?: () => void;
}

export function CreateUserForm({
  form,
  onSubmit,
  loading,
  submitLabel = "Create",
  showCancelButton = true,
  onCancel,
}: CreateUserFormProps) {
  // Fetch all roles for the multi-select
  const { data: rolesData, isLoading: rolesLoading } = useRolesPagination({
    page: 1,
    pageSize: 100, // server validation: max 100
  });

  // Transform roles data for MultiSelect component
  const roleList = useMemo(() => {
    if (!rolesData?.items) return [];
    return rolesData.items.map((role) => ({
      label: role.name,
      value: role.id!,
    }));
  }, [rolesData?.items]);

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
                <Input placeholder="Name" {...field} disabled={loading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Username" {...field} disabled={loading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="Email"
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
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Password"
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
          name="roleIds"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Select User Roles</FormLabel>
              <FormControl>
                <MultiSelect
                  options={roleList}
                  value={field.value}
                  onValueChange={field.onChange}
                  placeholder={
                    rolesLoading ? "Loading roles..." : "Choose roles..."
                  }
                  disabled={loading || rolesLoading}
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
