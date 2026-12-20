import { LanguageSwitcher } from "@/components/layout/header/language-switcher";
import { ThemeSwitcher } from "@/components/layout/header/theme-switcher";
import { locales } from "@/shared/i18n/setup";
import type { Theme } from "@/shared/theme/setup";
import { NavigationMenu } from "@/shared/ui/shadcn/navigation-menu";
import { useTranslations } from "next-intl";

interface HeaderProps {
  theme: Theme;
}

export default function Header({ theme }: HeaderProps): React.ReactNode {
  const t = useTranslations();
  return (
    <header className="bg-accent-foreground text-accent dark:bg-card dark:text-card-foreground">
      <div className="container mx-auto flex items-center justify-between gap-2 px-3 py-1">
        <NavigationMenu>
          <span className="text-2xl font-bold">{t("header.logo")}</span>
        </NavigationMenu>
        <div className="flex shrink-0 gap-2">
          <LanguageSwitcher locales={locales} />
          <ThemeSwitcher
            key={theme}
            initialTheme={theme}
          />
        </div>
      </div>
    </header>
  );
}
