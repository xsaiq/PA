import { QueryClient } from "@tanstack/react-query";
import { ApiError } from "../errors/ApiError";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: (failureCount, error: any) => {
        console.log("Retrying request:", { failureCount, error });
        if (error instanceof ApiError) {
          if (
            error.httpStatus &&
            error.httpStatus >= 400 &&
            error.httpStatus < 500
          ) {
            return false;
          }
        }
        return failureCount < 3;
      },
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: false,
      onError: (error: any) => {
        console.error("Mutation error:", error);
      },
    },
  },
});

// Make query client available globally for non-React contexts
(globalThis as any).__reactQueryClient = queryClient;
