"use client";

import { useRecipes } from "@/components/recipes/hooks/use-recipes";
import { RecipeCard } from "@/components/recipes/ui/recipe-card";
import { useTranslations } from "next-intl";
import { BasePagination } from "@/shared/ui/base-pagination";
import { BaseSearch } from "@/shared/ui/base-search";
import { withRecipesSearchParams } from "@/components/recipes/utils";
import { cn } from "@/shared/lib/utils";
import { RecipesListSkeleton } from "@/components/recipes/ui/recipes-list-skeleton";
import { useRecipesTags } from "@/components/recipes/hooks/use-recipes-tags";
import { TagsCarousel } from "@/components/recipes/ui/tags-carousel";

type RecipesListProps = React.ComponentProps<"div">;

export default function RecipesList({ className, ...props }: RecipesListProps): React.ReactNode {
  const t = useTranslations();
  const { tags } = useRecipesTags();
  const {
    tag,
    page,
    recipes,
    totalPages,
    searchQuery,
    isSearching,
    isRecipesLoading,
    setTag,
    setPage,
    setSearchQuery,
  } = useRecipes();

  return (
    <>
      {tags.length > 0 && (
        <TagsCarousel
          tags={tags}
          selectedTag={isSearching ? "" : tag}
          setSelectedTag={setTag}
        />
      )}
      <BaseSearch
        className="mb-4"
        label={t("actions.search")}
        query={searchQuery}
        setQuery={setSearchQuery}
      />
      {isRecipesLoading ? (
        <RecipesListSkeleton />
      ) : (
        <div
          className={cn(className, {
            "mb-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4": recipes.length > 0,
          })}
          {...props}
        >
          {recipes.length > 0 ? (
            recipes.map((recipe) => (
              <RecipeCard
                onTagClick={setTag}
                recipe={recipe}
                href={withRecipesSearchParams(`/recipes/${recipe.id}`, { page, q: searchQuery, tag })}
                key={recipe.id}
              />
            ))
          ) : (
            <span className="block text-center text-base font-medium text-muted-foreground">
              {t("recipes.notFound")}
            </span>
          )}
        </div>
      )}

      {!isSearching && totalPages > 1 && (
        <BasePagination
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </>
  );
}
