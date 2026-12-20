import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/shadcn/button";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { type CarouselApi, Carousel, CarouselContent, CarouselItem } from "@/shared/ui/shadcn/carousel";

type TagsCarouselProps = React.ComponentProps<"div"> & {
  tags: string[];
  selectedTag: string;
  setSelectedTag: (tag: string) => void;
};

export function TagsCarousel({
  tags,
  selectedTag,
  setSelectedTag,
  className,
  ...props
}: TagsCarouselProps): React.ReactNode {
  const t = useTranslations();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    carouselApi?.scrollTo(Math.max(0, tags.indexOf(selectedTag)));
  }, [selectedTag, tags, carouselApi]);

  return (
    <div
      className={cn("flex items-center justify-start overflow-hidden", className)}
      {...props}
    >
      <Button
        variant={!selectedTag ? "default" : "outline"}
        className="mr-2 cursor-pointer"
        aria-pressed={!selectedTag}
        onClick={() => setSelectedTag("")}
      >
        {t("actions.all")}
      </Button>
      <Carousel
        className="min-w-0 flex-1"
        opts={{ align: "start", dragFree: true }}
        setApi={setCarouselApi}
      >
        <CarouselContent className="-ml-2">
          {tags.map((tag) => (
            <CarouselItem
              key={tag}
              className="basis-auto pl-2"
            >
              <Button
                variant={selectedTag === tag ? "default" : "outline"}
                className="cursor-pointer"
                aria-pressed={selectedTag === tag}
                onClick={() => setSelectedTag(tag)}
              >
                {tag}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
