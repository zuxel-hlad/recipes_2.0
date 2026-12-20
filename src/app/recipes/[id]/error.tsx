"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/shared/ui/shadcn/button";

interface RecipeErrorProps {
  retry: () => void;
}

export default function RecipeError({ retry }: RecipeErrorProps): React.ReactNode {
  const t = useTranslations();

  return (
    <div className="container mx-auto flex flex-col items-center gap-4 px-3 py-20 text-center">
      <h1 className="text-2xl font-bold">{t("recipes.loadError")}</h1>
      <Button
        className="cursor-pointer"
        onClick={() => retry()}
      >
        {t("actions.retry")}
      </Button>
    </div>
  );
}
