import { useAuth } from "../hooks";
import { useNavigate, Outlet } from "react-router";
import { useEffect } from "react";
import { LoaderCircle } from "lucide-react";
import { useAccessiblePageGroups } from "../hooks/use-accessible-page-groups";

export default function RequireNonAuthLayout() {
  const { isAuthenticated, isPending, isRefreshing, isInitialLoading } =
    useAuth();
  const navigate = useNavigate();
  const { data: pageGroups, isLoading: isPageGroupsLoading } =
    useAccessiblePageGroups();

  useEffect(() => {
    console.log("RequireNonAuthLayout mounted: ", {
      isAuthenticated,
      isPending,
      isRefreshing,
      isInitialLoading,
      pageGroups,
    });
    if (
      isAuthenticated &&
      !isPending &&
      !isRefreshing &&
      !isInitialLoading &&
      pageGroups &&
      pageGroups.length > 0
    ) {
      const firstPage = pageGroups[0]?.pages?.[0];
      if (firstPage?.path) {
        navigate(firstPage.path, { replace: true });
      }
    }
  }, [
    isAuthenticated,
    isPending,
    isRefreshing,
    isInitialLoading,
    pageGroups,
    navigate,
  ]);

  if (isInitialLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <LoaderCircle className="h-16 w-16 animate-spin" />
        </span>
      </div>
    );
  }

  if ((isAuthenticated && !isPending && !isRefreshing) || isPageGroupsLoading) {
    return null;
  }

  return <Outlet />;
}
