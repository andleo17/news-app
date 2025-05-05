import { strapiAsset } from "~/lib/utils";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

type CarouselWrapperProps = {
  files: Array<{
    __typename?: "UploadFile";
    documentId: string;
    url: string;
    alternativeText?: string | null;
    caption?: string | null;
  }>;
};

export function CarouselWrapper({ files }: CarouselWrapperProps) {
  return (
    <Carousel className="max-w-2xl my-4">
      <CarouselContent className="flex justify-center">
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
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
