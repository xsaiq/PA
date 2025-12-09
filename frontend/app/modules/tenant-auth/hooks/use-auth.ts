import { useCallback } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TenantAuthService } from "../services/auth-service";
import { ApiError } from "~/modules/shared/errors/ApiError";
import { toast } from "sonner";
import { useEffect } from "react";
import type { LoginRequests, LoginResponseData } from "../types";
import { tenantIdKey } from "./use-tenant-id";
import { useNavigate } from "react-router";

export const tenantAuthKeys = {
  login: ["tenant-auth", "login"] as const,
  refresh: ["tenant-auth", "refresh"] as const,
};

export function useTenantAuth() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const {
    data: authData,
    isLoading: isRefreshing,
    isError: isRefreshError,
    error: refreshError,
    isFetched,
  } = useQuery<LoginResponseData>({
    queryKey: tenantAuthKeys.refresh,
    queryFn: TenantAuthService.refreshToken,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 10,
  });

  useEffect(() => {
    if (authData && (authData as LoginResponseData).tenantId) {
      queryClient.setQueryData(
        tenantIdKey,
        (authData as LoginResponseData).tenantId
      );
    }
  }, [authData, queryClient]);

  const accessToken = (authData as LoginResponseData | undefined)?.accessToken;
  const expiresAt = (authData as LoginResponseData | undefined)?.expiresAt;
  const isAuthenticated = !!accessToken;
  const isInitialLoading = !isFetched;

  const {
    mutate: loginMutate,
    isPending,
    isError,
    error,
    data,
  } = useMutation<LoginResponseData, unknown, LoginRequests>({
    mutationKey: tenantAuthKeys.login,
    mutationFn: TenantAuthService.login,
    onSuccess: (data: LoginResponseData) => {
      toast.success("Login successful", {
        description: "Welcome back! You have been logged in successfully.",
      });
      queryClient.invalidateQueries({ queryKey: tenantAuthKeys.refresh });
      if (data?.tenantId) queryClient.setQueryData(tenantIdKey, data.tenantId);
    },
    onError: (err) => {
      if (err instanceof ApiError) {
        console.error(
          "Login error:",
          err.message,
          err.httpStatus,
          err.errorCode
        );
      } else {
        console.error("Unknown error:", err);
      }
    },
  });

  const { mutate: logoutMutate } = useMutation({
    mutationKey: tenantAuthKeys.login,
    mutationFn: TenantAuthService.logout,
    onSuccess: () => {
      navigate("/tenant/login", { replace: true });
      toast.success("Logged out", {
        description: "You have been logged out successfully.",
      });
    },
    onError: (err) => {
      if (err instanceof ApiError) {
        console.error(
          "Logout error:",
          err.message,
          err.httpStatus,
          err.errorCode
        );
      } else {
        console.error("Unknown logout error:", err);
      }
    },
    onSettled: () => {
      queryClient.removeQueries({ queryKey: tenantAuthKeys.refresh });
      queryClient.removeQueries({ queryKey: tenantIdKey });
      queryClient.clear();
    },
  });

  const logout = useCallback(() => {
    logoutMutate();
  }, [queryClient]);

  return {
    accessToken,
    expiresAt,
    isAuthenticated,
    login: loginMutate,
    isPending,
    isError,
    error,
    data,
    logout,
    isRefreshing,
    isRefreshError,
    refreshError,
    isInitialLoading,
  };
}
