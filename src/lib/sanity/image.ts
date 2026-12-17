import imageUrlBuilder from "@sanity/image-url";
import { sanityClient, isSanityConfigured } from "./client";

const builder =
  isSanityConfigured && sanityClient ? imageUrlBuilder(sanityClient) : null;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function urlFor(source: any) {
  if (!builder || !source) return null;
  return builder.image(source);
}