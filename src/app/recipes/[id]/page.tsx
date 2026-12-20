import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createLoader } from "nuqs/server";
import { getRecipe } from "@/components/recipes/api/recipes";
import type { Recipe } from "@/components/recipes/types";
import { RecipeDetails } from "@/components/recipes/ui/recipe-details";
import { recipesSearchParams, withRecipesSearchParams } from "@/components/recipes/utils";

const listParamsLoader = createLoader(recipesSearchParams);

const getRecipeOrNotFound = async (id: string): Promise<Recipe> => {
  const recipe = /^\d+$/.test(id) ? await getRecipe(id) : null;
  return recipe ?? notFound();
};

export async function generateMetadata({ params }: PageProps<"/recipes/[id]">): Promise<Metadata> {
  const { id } = await params;
  const { name } = await getRecipeOrNotFound(id);

  return { title: name };
}

export default async function RecipePage({
  params,
  searchParams,
}: PageProps<"/recipes/[id]">): Promise<React.ReactNode> {
  const { id } = await params;
  const recipe = await getRecipeOrNotFound(id);
  const listParams = await listParamsLoader(searchParams);

  return (
    <div className="container mx-auto px-3 py-4">
      <RecipeDetails
        recipe={recipe}
        backHref={withRecipesSearchParams("/", listParams)}
      />
    </div>
  );
}
