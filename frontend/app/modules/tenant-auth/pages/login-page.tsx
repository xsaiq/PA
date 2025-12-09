import React from "react";
import { useTenantAuth } from "../hooks/use-auth";
import { useLoginForm } from "../hooks/use-login-form";
import type { LoginFormValues } from "../hooks/use-login-form";
import { LoginForm } from "../components/login-form";
import { AppLogo } from "~/shared/components/logos/app-logo";
import { cn } from "~/modules/shared/utils";
import { Button } from "~/modules/shared/components/buttons/button";
import { ApiError } from "~/modules/shared/errors/ApiError";

export default function TenantLoginPage({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { login, isPending, error } = useTenantAuth();
  const form = useLoginForm();

  const handleLoginSubmit = React.useCallback(
    (data: LoginFormValues) => {
      login(data, {
        onError: (err) => {
          if (err instanceof ApiError) {
            if (err.httpStatus === 401) {
              form.setError("identifier", {
                message: "Invalid email/username or password.",
              });
              form.setError("password", {
                message: "Invalid email/username or password.",
              });
            } else if (err.httpStatus && err.httpStatus >= 500) {
              form.setError("root", {
                message: "Server error. Please try again later.",
              });
            } else {
              form.setError("root", {
                message: err.message || "Login failed. Please try again.",
              });
            }
          } else {
            form.setError("root", {
              message:
                "Unable to connect. Please check your connection and try again.",
            });
          }
        },
      });
    },
    [login, form]
  );

  const rootError = form.formState.errors.root?.message;

  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-muted p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className={cn("flex flex-col gap-6", className)} {...props}>
          <div className="flex flex-col items-center gap-2">
            <a
              href="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex w-50 h-10 items-center justify-center rounded-md">
                <AppLogo size="lg" variant="dark" showLabel={false} />
              </div>
              <span className="sr-only">CSIRT.ID</span>
            </a>
            <h1 className="text-xl font-bold">Tenant Login</h1>
          </div>

          {rootError && (
            <div className="rounded-md bg-red-50 border border-red-200 p-3">
              <div className="flex">
                <svg
                  className="w-5 h-5 text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div className="ml-3">
                  <p className="text-sm text-red-800">{rootError}</p>
                </div>
              </div>
            </div>
          )}

          <LoginForm
            form={form}
            onSubmit={handleLoginSubmit}
            loading={isPending}
            submitLabel="Login"
          />

          <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
            <span className="bg-background text-muted-foreground relative z-10 px-2">
              Or
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <Button
              variant="outline"
              type="button"
              className="w-full"
              disabled={isPending}
            >
              Continue with Apple
            </Button>
            <Button
              variant="outline"
              type="button"
              className="w-full"
              disabled={isPending}
            >
              Continue with Google
            </Button>
          </div>

          <div className="text-muted-foreground text-center text-xs text-balance">
            By clicking continue, you agree to our{" "}
            <a href="#" className="underline underline-offset-4">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="underline underline-offset-4">
              Privacy Policy
            </a>
            .
          </div>
        </div>
      </div>
    </div>
  );
}
