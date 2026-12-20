"use client";

import { startTransition } from "react";
import { useLocale, useTranslations, type Locale } from "next-intl";
import { setLocale } from "@/shared/i18n/actions";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/shadcn/select";

interface LanguageSwitcherProps {
  locales: Locale[];
}

export function LanguageSwitcher({ locales }: LanguageSwitcherProps) {
  const locale = useLocale();
  const t = useTranslations("header");

  const handleChange = (nextLocale: Locale | null) => {
    if (!nextLocale) return;
    startTransition(() => setLocale(nextLocale).catch(() => {}));
  };

  return (
    <Select
      value={locale}
      onValueChange={handleChange}
    >
      <SelectTrigger aria-label={t("language")}>
        <SelectValue>{t(`languageCodes.${locale}`)}</SelectValue>
      </SelectTrigger>
      <SelectContent
        align="end"
        alignItemWithTrigger={false}
      >
        {locales.map((option) => (
          <SelectItem
            key={option}
            value={option}
            lang={option}
          >
            {t(`languages.${option}`)}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
