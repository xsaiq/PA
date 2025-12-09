import { cn } from "~/shared/utils";
import { APP_LOGO_CONFIG } from "./config";

interface AppLogoProps extends React.ComponentProps<"div"> {
  /**
   * Size of the logo - affects both width and height
   */
  size?: "sm" | "md" | "lg" | "xl";
  /**
   * Color variant of the logo
   */
  variant?: "dark" | "light";
  /**
   * Whether to show the text label
   */
  showLabel?: boolean;
  /**
   * Custom size class (overrides the size prop)
   */
  sizeClass?: string;
  /**
   * App name to display in label and alt text
   */
  appName?: string;
}

const sizeClasses = {
  // sm: "size-6",
  // md: "size-12",
  // xl: "size-24",
  // lg: "size-16",
  sm: "w-20 h-6",
  md: "w-30 h-8",
  lg: "w-40 h-10",
  xl: "w-50 h-12",
};

export function AppLogo({
  size = "md",
  variant = APP_LOGO_CONFIG.defaultVariant,
  showLabel = false,
  sizeClass,
  appName = APP_LOGO_CONFIG.defaultAppName,
  className,
  ...props
}: AppLogoProps) {
  const logoSrc = APP_LOGO_CONFIG.images[variant];
  const logoSize = sizeClass || sizeClasses[size];

  return (
    <div
      className={cn("flex flex-col items-center gap-2", className)}
      {...props}
    >
      <div className="flex items-center justify-center">
        <img src={logoSrc} alt={`${appName} Logo`} className={logoSize} />
      </div>
      {showLabel && (
        <span className="font-medium text-foreground">{appName}</span>
      )}
    </div>
  );
}

// Export a simple version for common use cases
export function AppLogoSimple({
  size = "md",
  variant = APP_LOGO_CONFIG.defaultVariant,
  appName = APP_LOGO_CONFIG.defaultAppName,
  className,
  ...props
}: Omit<AppLogoProps, "showLabel">) {
  return (
    <AppLogo
      size={size}
      variant={variant}
      showLabel={false}
      appName={appName}
      className={className}
      {...props}
    />
  );
}
