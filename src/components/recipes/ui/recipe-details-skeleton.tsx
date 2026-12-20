import { Skeleton } from "@/shared/ui/shadcn/skeleton";

const FACTS_SKELETON_COUNT = 6;

export function RecipeDetailsSkeleton(): React.ReactNode {
  return (
    <div>
      <Skeleton className="mb-3 h-8 w-32" />
      <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-10">
        <Skeleton className="aspect-4/3 rounded-xl" />
        <div className="flex flex-col gap-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-5 w-48" />
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
            {Array.from({ length: FACTS_SKELETON_COUNT }, (_, idx) => (
              <Skeleton
                key={idx}
                className="h-19 rounded-xl"
              />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
        <Skeleton className="h-72 rounded-xl" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
    </div>
  );
}
