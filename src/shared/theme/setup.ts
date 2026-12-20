export const THEME_COOKIE = "app-theme";
export const THEME_COOKIE_OPTIONS = {
  path: "/",
  maxAge: 60 * 60 * 24 * 365,
  sameSite: "lax",
} as const;

export const themes = ["light", "dark", "system"] as const;
export type Theme = (typeof themes)[number];
export const DEFAULT_THEME: Theme = "system";

export const isTheme = (value: unknown): value is Theme => themes.includes(value as Theme);
