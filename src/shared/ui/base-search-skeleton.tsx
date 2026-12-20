import { cn } from "@/shared/lib/utils";
import { Skeleton } from "@/shared/ui/shadcn/skeleton";

type BaseSearchSkeletonProps = React.ComponentProps<"div">;

export function BaseSearchSkeleton({ className, ...props }: BaseSearchSkeletonProps): React.ReactNode {
  return (
    <div
      className={cn("flex flex-col gap-2", className)}
      {...props}
    >
      <Skeleton className="h-lh w-20 text-sm leading-snug" />
      <Skeleton className="h-8 w-full" />
    </div>
  );
}
