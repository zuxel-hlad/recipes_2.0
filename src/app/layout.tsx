import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import { Suspense } from "react";
import Header from "@/components/layout/header/header";
import Footer from "@/components/layout/footer/footer";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { cookies } from "next/headers";
import { QueryProvider } from "@/providers/query-provider";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { DEFAULT_THEME, isTheme, THEME_COOKIE } from "@/shared/theme/setup";
import "./globals.css";

const robotoFont = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return { title: t("header.logo"), description: t("home.description") };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const storedTheme = (await cookies()).get(THEME_COOKIE)?.value;
  const theme = isTheme(storedTheme) ? storedTheme : DEFAULT_THEME;

  return (
    <html
      lang={locale}
      data-theme={theme}
      className={`${robotoFont.variable} h-full scroll-pt-20 antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <Suspense>
          <NextIntlClientProvider>
            <QueryProvider>
              <NuqsAdapter>
                <Header theme={theme} />
                <main className="flex-1">{children}</main>
                <Footer />
              </NuqsAdapter>
            </QueryProvider>
          </NextIntlClientProvider>
        </Suspense>
      </body>
    </html>
  );
}
