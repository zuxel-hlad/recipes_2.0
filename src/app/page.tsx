import { Suspense } from "react";
import HomeInfo from "@/components/page-sections/home/page-info";
import RecipesContainer from "@/components/recipes/ui/recipes-container";
import { SearchParams, createLoader } from "nuqs/server";
import { recipesSearchParams } from "@/components/recipes/utils";
import { RecipesListSkeleton } from "@/components/recipes/ui/recipes-list-skeleton";
import { TagsCarouselSkeleton } from "@/components/recipes/ui/tags-carousel-skeleton";
import { BaseSearchSkeleton } from "@/shared/ui/base-search-skeleton";

const paramsLoader = createLoader(recipesSearchParams);

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}): Promise<React.ReactNode> {
  const { page, q, tag } = await paramsLoader(searchParams);

  return (
    <div className="container mx-auto px-3 py-1.5">
      <HomeInfo />
      <Suspense
        fallback={
          <>
            <TagsCarouselSkeleton />
            <BaseSearchSkeleton className="mb-4" />
            <RecipesListSkeleton />
          </>
        }
      >
        <RecipesContainer
          page={page}
          q={q}
          tag={tag}
        />
      </Suspense>
    </div>
  );
}
