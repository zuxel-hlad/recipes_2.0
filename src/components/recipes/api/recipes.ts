import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { Recipe, RecipesRequest, RecipesResponse } from "@/components/recipes/types";
import { ApiError, apiRequest } from "@/shared/services/base-service";
import { getRecipesUrlPathWithParams } from "@/components/recipes/utils";

export const recipesQuery = (request: RecipesRequest) => {
  const { path, params } = getRecipesUrlPathWithParams(request);

  return queryOptions({
    queryKey: ["recipes", path, params.toString()],
    queryFn: async () => apiRequest<RecipesResponse>({ input: `${process.env.NEXT_PUBLIC_API_URL}${path}?${params}` }),
    placeholderData: keepPreviousData,
  });
};

export const recipesTagsQuery = queryOptions({
  queryKey: ["recipesTags"],
  queryFn: async () => apiRequest<string[]>({ input: `${process.env.NEXT_PUBLIC_API_URL}/recipes/tags` }),
});

export const getRecipe = (id: string): Promise<Recipe | null> =>
  apiRequest<Recipe>({ input: `${process.env.NEXT_PUBLIC_API_URL}/recipes/${id}` }).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  });
