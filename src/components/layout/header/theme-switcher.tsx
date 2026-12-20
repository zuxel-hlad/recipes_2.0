"use client";

import { useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { applyTheme } from "@/shared/theme/apply-theme";
import { themes, type Theme } from "@/shared/theme/setup";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/shadcn/select";

const THEME_ICONS = { light: Sun, dark: Moon, system: Monitor };

interface ThemeSwitcherProps {
  initialTheme: Theme;
}

export function ThemeSwitcher({ initialTheme }: ThemeSwitcherProps) {
  const [theme, setTheme] = useState(initialTheme);
  const t = useTranslations("header");
  const CurrentIcon = THEME_ICONS[theme];

  const handleChange = (nextTheme: Theme | null) => {
    if (!nextTheme) return;
    setTheme(nextTheme);
    applyTheme(nextTheme);
  };

  return (
    <Select
      value={theme}
      onValueChange={handleChange}
    >
      <SelectTrigger aria-label={t("theme")}>
        <SelectValue>
          <CurrentIcon aria-hidden />
          <span className="sr-only">{t(`themes.${theme}`)}</span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent
        className="w-auto"
        align="end"
        alignItemWithTrigger={false}
      >
        {themes.map((option) => {
          const Icon = THEME_ICONS[option];
          return (
            <SelectItem
              key={option}
              value={option}
            >
              <Icon aria-hidden />
              {t(`themes.${option}`)}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}
