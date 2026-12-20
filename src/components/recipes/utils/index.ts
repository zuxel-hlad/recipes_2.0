import { createParser, createSerializer, parseAsString } from "nuqs/server";
import { RECIPES_PER_PAGE_LIMIT, RECIPES_SEARCH_MIN_LENGTH } from "@/components/recipes/constants";
import { RecipesRequest } from "@/components/recipes/types";

export const pageParser = createParser({
  parse: (value) => {
    const page = parseInt(value, 10);
    return Number.isNaN(page) ? null : Math.max(1, page);
  },
  serialize: String,
}).withDefault(1);

export const recipesSearchParams = {
  page: pageParser,
  q: parseAsString.withDefault(""),
  tag: parseAsString.withDefault(""),
};

export const withRecipesSearchParams = createSerializer(recipesSearchParams);

export const getSearchTerm = (query?: string): string => {
  const term = query?.trim() ?? "";
  return term.length >= RECIPES_SEARCH_MIN_LENGTH ? term : "";
};

export const getRecipesUrlPathWithParams = (request: RecipesRequest): { path: string; params: URLSearchParams } => {
  const { q, page, tag } = request;
  const searchQuery = getSearchTerm(q);

  if (searchQuery) {
    return { path: "/recipes/search", params: new URLSearchParams({ q: searchQuery }) };
  }

  const params = new URLSearchParams({
    skip: String((page - 1) * RECIPES_PER_PAGE_LIMIT),
    limit: String(RECIPES_PER_PAGE_LIMIT),
  });

  return { path: tag ? `/recipes/tag/${encodeURIComponent(tag)}` : "/recipes", params };
};
