import { Outlet } from "react-router";
import { ThemeProvider } from "~/shared/components/themes/theme-provider";

export default function ThemeProviderLayout() {
  return (
    <ThemeProvider storageKey="vite-ui-theme">
      <Outlet />
    </ThemeProvider>
  );
}
