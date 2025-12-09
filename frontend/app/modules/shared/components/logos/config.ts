/**
 * App Logo Configuration
 *
 * Centralized configuration for logo components.
 * Update these values to customize the logo system for different applications.
 */

import { da } from "zod/v4/locales";

export const APP_LOGO_CONFIG = {
  // Default app name
  defaultAppName: "Mata Elang",

  // Logo image paths
  images: {
    dark: "/images/csirt-logo-white.png",
    light: "/images/csirt-logo-black.png",
  },

  // Default variant
  defaultVariant: "light" as const,

  // Default sizes
  defaultSizes: {
    small: "sm" as const,
    medium: "md" as const,
    large: "lg" as const,
    hero: "xl" as const,
  },
} as const;

// Type for the configuration
export type AppLogoVariant = keyof typeof APP_LOGO_CONFIG.images;
