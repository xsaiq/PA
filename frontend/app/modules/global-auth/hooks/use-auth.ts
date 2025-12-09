import { useCallback } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AuthService } from "../services/auth-service";
import { ApiError } from "~/modules/shared/errors/ApiError";
import { toast } from "sonner";
import type { LoginRequests } from "../types";
import { useNavigate } from "react-router";

export const authKeys = {
  login: ["auth", "login"] as const,
  refresh: ["auth", "refresh"] as const,
  logout: ["auth", "logout"] as const,
};

export function useAuth() {
  const queryClient = useQueryClient();
  let navigate = useNavigate();

  const {
    data: authData,
    isLoading: isRefreshing,
    isError: isRefreshError,
    error: refreshError,
    isFetched,
  } = useQuery({
    queryKey: authKeys.refresh,
    queryFn: AuthService.refreshToken,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchInterval: 1000 * 60 * 10,
  });

  const accessToken = authData?.accessToken;
  const expiresAt = authData?.expiresAt;
  const isAuthenticated = !!accessToken;
  const isInitialLoading = !isFetched;

  const {
    mutate: loginMutate,
    isPending,
    isError,
    error,
    data,
  } = useMutation({
    mutationKey: authKeys.login,
    mutationFn: AuthService.login,
    onSuccess: () => {
      toast.success("Login successful", {
        description: "Welcome back! You have been logged in successfully.",
      });
      queryClient.invalidateQueries({ queryKey: authKeys.refresh });
      queryClient.invalidateQueries({ queryKey: ["accessiblePageGroups"] });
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
    mutationKey: authKeys.logout,
    mutationFn: AuthService.logout,
    onSuccess: () => {
      navigate("/login", { replace: true });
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
      queryClient.removeQueries({ queryKey: authKeys.refresh });
      queryClient.removeQueries({ queryKey: ["accessiblePageGroups"] });
      queryClient.clear();
    },
  });

  const logout = useCallback(() => {
    logoutMutate();
  }, [logoutMutate]);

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
