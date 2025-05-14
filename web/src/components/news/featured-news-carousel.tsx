import type { GetFeaturedArticlesQuery } from "~/gql/graphql";

import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "~/components/ui/carousel";
import { strapiAsset } from "~/lib/utils";
import { Calendar } from "lucide-react";
import { Badge } from "../ui/badge";

type FeaturedNewsCarouselProps = {
  articles: GetFeaturedArticlesQuery["articles"];
};

const AUTOPLAY_DELAY = 8000;

function FeaturedNewsCarousel({ articles }: FeaturedNewsCarouselProps) {
  return (
    <Carousel
      plugins={[Autoplay({ delay: AUTOPLAY_DELAY })]}
      className="h-full"
    >
      <CarouselContent className="h-full">
        {articles
          .filter((article) => article !== null)
          .map((article) => (
            <CarouselItem key={article.slug}>
              <div className="relative size-full">
                <img
                  src={strapiAsset(article.cover.url)}
                  alt={article.cover.alternativeText ?? article.slug}
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-0 text-white p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <a href={`/${article.category?.slug}`}>
                      <Badge
                        variant="outline"
                        className="text-primary-foreground border-primary-foreground"
                      >
                        {article.category?.name ?? "Destacado"}
                      </Badge>
                    </a>
                    <div className="flex items-center text-xs">
                      <Calendar className="mr-1 h-3 w-3" />
                      <time dateTime={article.updatedAt}>
                        {new Date(article.updatedAt).toLocaleDateString()}
                      </time>
                    </div>
                  </div>
                  <a
                    href={`/${article.category?.slug}/${article.slug}`}
                    className="hover:underline"
                  >
                    <h3 className="font-bold leading-5">{article.title}</h3>
                  </a>
                </div>
              </div>
            </CarouselItem>
          ))}
      </CarouselContent>
    </Carousel>
  );
}

export { FeaturedNewsCarousel };
