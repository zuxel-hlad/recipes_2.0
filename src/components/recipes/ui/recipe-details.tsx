import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ChefHat, Clock, CookingPot, Flame, Star, Timer, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { DIFFICULTY_COLORS, POPULAR_REVIEW_THRESHOLD } from "@/components/recipes/constants";
import type { Recipe } from "@/components/recipes/types";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/shadcn/badge";
import { buttonVariants } from "@/shared/ui/shadcn/button";
import { Card, CardContent } from "@/shared/ui/shadcn/card";

interface RecipeDetailsProps {
  recipe: Recipe;
  backHref: string;
}

export function RecipeDetails({ recipe, backHref }: RecipeDetailsProps): React.ReactNode {
  const t = useTranslations();

  const formatMinutes = (count: number): string => (count > 0 ? t("recipes.minutes", { count }) : "—");

  const facts = [
    { icon: Timer, label: t("recipes.prepTime"), value: formatMinutes(recipe.prepTimeMinutes) },
    { icon: CookingPot, label: t("recipes.cookTime"), value: formatMinutes(recipe.cookTimeMinutes) },
    {
      icon: Clock,
      label: t("recipes.totalTime"),
      value: formatMinutes(recipe.prepTimeMinutes + recipe.cookTimeMinutes),
    },
    { icon: Users, label: t("recipes.servings"), value: recipe.servings },
    {
      icon: Flame,
      label: t("recipes.caloriesPerServing"),
      value: t("recipes.calories", { count: recipe.caloriesPerServing }),
    },
    {
      icon: ChefHat,
      label: t("recipes.difficulty"),
      value: t(`recipes.difficultyLevel.${recipe.difficulty}`),
      valueClassName: DIFFICULTY_COLORS[recipe.difficulty],
    },
  ];

  return (
    <article>
      <Link
        href={backHref}
        className={cn(buttonVariants({ variant: "ghost" }), "mb-3 -ml-2.5")}
      >
        <ArrowLeft aria-hidden />
        {t("recipes.backToList")}
      </Link>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-10">
        <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-muted">
          <Image
            fill
            preload
            src={recipe.image}
            alt={recipe.name}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          {recipe.reviewCount >= POPULAR_REVIEW_THRESHOLD && (
            <Badge className="absolute top-3 left-3 bg-red-500">{t("recipes.mostPopular")}</Badge>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <p className="text-sm text-muted-foreground">{[recipe.cuisine, ...recipe.mealType].join(" · ")}</p>
          <h1 className="text-3xl font-bold text-balance wrap-break-word lg:text-4xl">{recipe.name}</h1>

          <p className="flex items-center gap-1.5 text-sm">
            <Star
              aria-hidden
              className="size-4 fill-amber-400 text-amber-400"
            />
            <span className="sr-only">{t("recipes.rating", { rating: recipe.rating })}</span>
            <strong aria-hidden>{recipe.rating}</strong>
            <span className="text-muted-foreground">({t("recipes.reviews", { count: recipe.reviewCount })})</span>
          </p>

          <ul className="flex flex-wrap gap-1.5">
            {recipe.tags.map((tag) => (
              <li key={tag}>
                <Badge
                  variant="secondary"
                  render={<Link href={{ pathname: "/", query: { tag } }} />}
                >
                  {tag}
                </Badge>
              </li>
            ))}
          </ul>

          <dl className="grid grid-cols-2 gap-2 md:grid-cols-3">
            {facts.map(({ icon: Icon, label, value, valueClassName }) => (
              <div
                key={label}
                className="flex flex-col gap-1 rounded-xl bg-muted p-3"
              >
                <dt className="flex items-start gap-1.5 text-xs text-muted-foreground">
                  <Icon
                    aria-hidden
                    className="size-4 shrink-0"
                  />
                  {label}
                </dt>
                <dd className={cn("mt-auto text-lg font-bold", valueClassName)}>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-start lg:gap-10">
        <Card>
          <CardContent>
            <h2 className="mb-2 text-xl font-bold">{t("recipes.ingredients")}</h2>
            <ul className="divide-y text-base">
              {recipe.ingredients.map((ingredient, idx) => (
                <li
                  key={idx}
                  className="py-2"
                >
                  {ingredient}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <section>
          <h2 className="mb-4 text-xl font-bold">{t("recipes.instructions")}</h2>
          <ol className="flex flex-col gap-5">
            {recipe.instructions.map((instruction, idx) => (
              <li
                key={idx}
                className="flex gap-3"
              >
                <span
                  aria-hidden
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
                >
                  {idx + 1}
                </span>
                <p className="min-w-0 pt-1 text-base leading-relaxed">{instruction}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
