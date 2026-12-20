import { useQuery } from "@tanstack/react-query";
import { recipesQuery } from "@/components/recipes/api/recipes";
import { RECIPES_PER_PAGE_LIMIT, RECIPES_SEARCH_DEBOUNCE_MS } from "@/components/recipes/constants";
import { getSearchTerm, recipesSearchParams } from "@/components/recipes/utils";
import { useDebouncedValue } from "@/shared/hooks/use-debounced-value";
import { useQueryStates } from "nuqs";

export const useRecipes = () => {
  const [{ page, q, tag }, setParams] = useQueryStates(recipesSearchParams);
  const debouncedQuery = useDebouncedValue(q, RECIPES_SEARCH_DEBOUNCE_MS);
  const activeQuery = q ? debouncedQuery : "";
  const { data, isPending, isPlaceholderData } = useQuery(recipesQuery({ page, q: activeQuery, tag }));

  const recipes = data?.recipes ?? [];
  const totalPages = Math.ceil((data?.total ?? 1) / RECIPES_PER_PAGE_LIMIT);
  const isRecipesLoading = isPending || isPlaceholderData;
  const isSearching = getSearchTerm(activeQuery).length > 0;

  const setPage = (nextPage: number): void => {
    setParams({ page: nextPage });
  };

  const setSearchQuery = (value: string): void => {
    setParams({ q: value || null, page: null });
  };

  const setTag = (value: string): void => {
    setParams({ tag: value || null, q: null, page: null });
  };

  return {
    page,
    recipes,
    totalPages,
    isRecipesLoading,
    searchQuery: q,
    isSearching,
    tag,
    setSearchQuery,
    setPage,
    setTag,
  };
};
