import { ChefHat } from "lucide-react";
import { useTranslations } from "next-intl";

export function Logo(): React.ReactNode {
  const t = useTranslations();
  return (
    <div className="flex items-center gap-2">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-orange-600 text-white sm:size-9">
        <ChefHat
          aria-hidden
          className="size-5"
        />
      </span>
      <span className="text-lg font-bold tracking-tight sm:text-xl">{t("header.logo")}</span>
    </div>
  );
}
