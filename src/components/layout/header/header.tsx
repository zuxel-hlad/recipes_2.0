import { LanguageSwitcher } from "@/components/layout/header/language-switcher";
import { ThemeSwitcher } from "@/components/layout/header/theme-switcher";
import { Logo } from "@/components/layout/logo/logo";
import { locales } from "@/shared/i18n/setup";
import type { Theme } from "@/shared/theme/setup";

interface HeaderProps {
  theme: Theme;
}

export default function Header({ theme }: HeaderProps): React.ReactNode {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between gap-2 px-3">
        <Logo />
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
