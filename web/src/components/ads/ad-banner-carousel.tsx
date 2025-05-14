import type { GetAdsQuery } from "~/gql/graphql";

import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "~/components/ui/carousel";

import { AdBanner } from "./ad-banner";

type AdBannerCarouselProps = {
  ads: GetAdsQuery["ads"];
};

const AUTOPLAY_DELAY = 10000;

function AdBannerCarousel({ ads }: AdBannerCarouselProps) {
  return (
    <Carousel
      plugins={[Autoplay({ delay: AUTOPLAY_DELAY })]}
      className="h-full"
    >
      <CarouselContent className="h-full">
        {ads
          .filter((ad) => ad !== null)
          .map((ad) => (
            <CarouselItem key={ad.name}>
              <AdBanner ad={ad} />
            </CarouselItem>
          ))}
        <CarouselItem>
          <div className="size-full flex items-center justify-center">
            <p className="text-sm text-muted-foreground">
              Publicita con nosotros y llega a más personas. Contáctanos a{" "}
              <a
                href="mailto:publicidad@enteratecix.lat"
                className="font-bold underline"
              >
                {" "}
                publicidad@enteratecix.lat
              </a>{" "}
              y haz crecer tu negocio.
            </p>
          </div>
        </CarouselItem>
      </CarouselContent>
    </Carousel>
  );
}

export { AdBannerCarousel };
