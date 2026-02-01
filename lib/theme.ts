/**
 * Dark theme CSS custom properties for the app.
 * Single source of truth for dark theme.
 */

const DARK_THEME_VARS: Record<string, string> = {
  "--background": "#141414",
  "--foreground": "#FFFFFF",
  "--card": "#1C2123",
  "--card-foreground": "#FFFFFF",
  "--popover": "#1C2123",
  "--popover-foreground": "#FFFFFF",
  "--primary": "#8921FE",
  "--primary-foreground": "#FFFFFF",
  "--secondary": "#262626",
  "--secondary-foreground": "#FFFFFF",
  "--muted": "#262626",
  "--muted-foreground": "#ADADAD",
  "--accent": "#2D3437",
  "--accent-foreground": "#FFFFFF",
  "--destructive": "#E50040",
  "--destructive-foreground": "#FFFFFF",
  "--border": "#262626",
  "--input": "#262626",
  "--ring": "#8921FE",
  "--hero-bg": "#31393F",
  "--hero-foreground": "#FFFFFF",
};

/**
 * Returns CSS custom properties for :root and .dark.
 */
export function getDarkThemeCss(): string {
  const decls = Object.entries(DARK_THEME_VARS)
    .map(([k, v]) => `${k}: ${v};`)
    .join("\n  ");
  return `:root, .dark {\n  ${decls}\n}`;
}
