import { defaultLocale, LOCALE_COOKIE, LOCALE_COOKIE_OPTIONS, isLocale } from "@/shared/i18n/setup";
import { isTheme, THEME_COOKIE, THEME_COOKIE_OPTIONS } from "@/shared/theme/setup";
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const response = NextResponse.next();

  if (!isLocale(request.cookies.get(LOCALE_COOKIE)?.value)) {
    response.cookies.set(LOCALE_COOKIE, defaultLocale, LOCALE_COOKIE_OPTIONS);
  }

  const theme = request.cookies.get(THEME_COOKIE)?.value;
  const isPageLoad = request.headers.get("sec-fetch-dest") === "document";

  if (isPageLoad && isTheme(theme)) {
    response.cookies.set(THEME_COOKIE, theme, THEME_COOKIE_OPTIONS);
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
