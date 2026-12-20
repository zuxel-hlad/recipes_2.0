import { useTranslations } from "next-intl";
import { RecipeDetailsSkeleton } from "@/components/recipes/ui/recipe-details-skeleton";

export default function RecipeLoading(): React.ReactNode {
  const t = useTranslations();

  return (
    <div className="container mx-auto px-3 py-4">
      <title>{t("header.logo")}</title>
      <RecipeDetailsSkeleton />
    </div>
  );
}
