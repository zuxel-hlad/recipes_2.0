import { RecipeDetailsSkeleton } from "@/components/recipes/ui/recipe-details-skeleton";

export default function RecipeLoading(): React.ReactNode {
  return (
    <div className="container mx-auto px-3 py-4">
      <RecipeDetailsSkeleton />
    </div>
  );
}
