import { recipesTagsQuery } from "@/components/recipes/api/recipes";
import { useQuery } from "@tanstack/react-query";

export const useRecipesTags = () => {
  const { data } = useQuery(recipesTagsQuery);

  return { tags: data ?? [] };
};
