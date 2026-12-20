import { cn } from "@/shared/lib/utils";
import { Skeleton } from "@/shared/ui/shadcn/skeleton";

const TAGS_SKELETON_COUNT = 20;

type TagsCarouselSkeletonProps = React.ComponentProps<"div">;

export function TagsCarouselSkeleton({ className, ...props }: TagsCarouselSkeletonProps): React.ReactNode {
  return (
    <div
      className={cn("flex gap-2 overflow-hidden", className)}
      {...props}
    >
      {Array.from({ length: TAGS_SKELETON_COUNT }, (_, idx) => (
        <Skeleton
          key={idx}
          className="h-8 w-20 shrink-0"
        />
      ))}
    </div>
  );
}
