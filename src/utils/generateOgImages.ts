import type { CollectionEntry } from "astro:content";
import { Resvg } from "@resvg/resvg-js";
import siteOgImage from "./og-templates/site";

function svgBufferToPngBuffer(svg: string) {
  const resvg = new Resvg(svg);
  const pngData = resvg.render();
  return pngData.asPng();
}

export async function generateOgImageForPost(post: CollectionEntry<"blog">) {
  const svg = await siteOgImage(post);
  return svgBufferToPngBuffer(svg);
}

export async function generateOgImageForSite(es = false) {
  const svg = await siteOgImage(undefined, es);
  return svgBufferToPngBuffer(svg);
}
