import { cn, strapiAsset } from "~/lib/utils";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "./ui/carousel";

import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";

type CarouselWrapperProps = {
  files: Array<{
    __typename?: "UploadFile";
    documentId: string;
    url: string;
    alternativeText?: string | null;
    caption?: string | null;
  }>;
};

const AUTOPLAY_DELAY = 8000;

export function CarouselWrapper({ files }: CarouselWrapperProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div>
      <Carousel
        plugins={[Autoplay({ delay: AUTOPLAY_DELAY })]}
        setApi={setApi}
        className="max-w-2xl my-4"
      >
        <CarouselContent>
          {files.map((file) => (
            <CarouselItem key={file.documentId}>
              <figure>
                <img
                  src={strapiAsset(file.url)}
                  alt={file.alternativeText ?? file.documentId}
                  className="h-96 object-cover"
                />
                {file.caption && <figcaption>{file.caption}</figcaption>}
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="flex items-center justify-center flex-wrap gap-2 py-2">
          <CarouselPrevious className="static translate-none" />
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={cn(
                "w-3 h-3 rounded-full transition-colors duration-200",
                current - 1 === index ? "bg-primary" : "bg-gray-300"
              )}
              aria-label={`Ir a ${index + 1}`}
            />
          ))}
          <CarouselNext className="static translate-none" />
        </div>
      </Carousel>
    </div>
  );
}
