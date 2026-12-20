import { THEME_COOKIE, THEME_COOKIE_OPTIONS, type Theme } from "@/shared/theme/setup";

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const { path, maxAge, sameSite } = THEME_COOKIE_OPTIONS;
  document.cookie = `${THEME_COOKIE}=${theme}; path=${path}; max-age=${maxAge}; samesite=${sameSite}`;
}
