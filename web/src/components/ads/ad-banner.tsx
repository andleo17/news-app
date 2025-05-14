import type { GetAdsQuery } from "~/gql/graphql";
import { getMediaType, strapiAsset } from "~/lib/utils";

type AdBannerProps = {
  ad: NonNullable<GetAdsQuery["ads"][number]>;
};

function ImageAdBanner({ ad }: AdBannerProps) {
  return (
    <img
      className="size-full object-cover"
      src={strapiAsset(ad.banner.url)}
      alt={ad.banner.alternativeText ?? ad.name}
    />
  );
}

function VideoAdBanner({ ad }: AdBannerProps) {
  return (
    <video
      className="size-full object-cover"
      src={strapiAsset(ad.banner.url)}
      autoPlay
      loop
      muted
      controls={false}
    />
  );
}

function AdBanner({ ad }: AdBannerProps) {
  const mediaType = getMediaType(ad?.banner.ext ?? "jpeg");

  const AdBannerComponent =
    mediaType === "video" ? VideoAdBanner : ImageAdBanner;

  if (ad.url)
    return (
      <a
        className="block"
        href={ad.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <AdBannerComponent ad={ad} />
      </a>
    );

  return <AdBannerComponent ad={ad} />;
}

export { AdBanner };
