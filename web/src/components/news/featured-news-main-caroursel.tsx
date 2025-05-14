import type { GetMainArticleQuery } from "~/gql/graphql";

import { Calendar } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "~/components/ui/carousel";
import { Badge } from "~/components/ui/badge";

import { strapiAsset } from "~/lib/utils";

type FeaturedNewsMainCarouselProps = {
  articles: GetMainArticleQuery["articles"];
};

const AUTOPLAY_DELAY = 8000;

function FeaturedNewsMainCarousel({ articles }: FeaturedNewsMainCarouselProps) {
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-0 text-white p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <a href={`/${article.category?.slug}`}>
                      <Badge>{article.category?.name ?? "Destacado"}</Badge>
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
                    <h2 className="mb-2 text-2xl leading-none font-bold md:text-3xl">
                      {article.title}
                    </h2>
                  </a>
                  <p className="mb-2 line-clamp-2 text-sm text-gray-200">
                    {article.description}
                  </p>
                  <small className="text-sm font-medium text-secondary">
                    {article.author?.fullName}
                  </small>
                </div>
              </div>
            </CarouselItem>
          ))}
      </CarouselContent>
      <div className="hidden absolute top-0 bottom-0 right-0 left-auto flex-col justify-center gap-2 mr-4 sm:flex">
        <CarouselPrevious className="static translate-none" />
        <CarouselNext className="static translate-none" />
      </div>
    </Carousel>
  );
}

export { FeaturedNewsMainCarousel };
