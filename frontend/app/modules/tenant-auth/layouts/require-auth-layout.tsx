import { useTenantAuth } from "../hooks/use-auth";
import { useNavigate, Outlet } from "react-router";
import { useEffect } from "react";
import { LoaderCircle } from "lucide-react";

export default function RequireAuthLayout() {
  const { isAuthenticated, isPending, isRefreshing, isInitialLoading } =
    useTenantAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated && !isPending && !isRefreshing && !isInitialLoading) {
      navigate("/tenant/login", { replace: true });
    }
  }, [isAuthenticated, isPending, isRefreshing, isInitialLoading, navigate]);

  if (isInitialLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <LoaderCircle className="h-16 w-16 animate-spin" />
        </span>
      </div>
    );
  }

  if (!isAuthenticated && !isPending && !isRefreshing) {
    return null;
  }

  return <Outlet />;
}
