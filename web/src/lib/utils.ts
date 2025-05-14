import type { ClassValue } from "clsx";

import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import { STRAPI_URL } from "./constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function strapiAsset(path: string) {
  return new URL(path, STRAPI_URL).href;
}

export function getMediaType(extension: string) {
  const imageExtensions = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
  const videoExtensions = [".mp4", ".avi", ".mov", ".mkv"];

  if (imageExtensions.includes(extension)) {
    return "img";
  } else if (videoExtensions.includes(extension)) {
    return "video";
  } else {
    return null;
  }
}
