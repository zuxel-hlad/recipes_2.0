import Link from "next/link";
import { useTranslations } from "next-intl";
import { buttonVariants } from "@/shared/ui/shadcn/button";

export default function RecipeNotFound(): React.ReactNode {
  const t = useTranslations();

  return (
    <div className="container mx-auto flex flex-col items-center gap-4 px-3 py-20 text-center">
      <h1 className="text-2xl font-bold">{t("recipes.recipeNotFound")}</h1>
      <Link
        href="/"
        className={buttonVariants()}
      >
        {t("recipes.backToList")}
      </Link>
    </div>
  );
}
