import { useQuery } from "@tanstack/react-query";
import { useAuth } from "./use-auth";
import { UserInfoService } from "../services/user-info-service";

export const userInfoKeys = {
  all: ["user-info"] as const,
};

export function useUserInfo() {
  const { accessToken } = useAuth();
  const query = useQuery({
    queryKey: userInfoKeys.all,
    queryFn: () => UserInfoService.fetchUserInfo(accessToken ?? undefined),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
  return query;
}
