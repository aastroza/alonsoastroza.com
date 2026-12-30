import type { APIRoute } from "astro";
import { SITE } from "@/config";
import { getReel } from "@/utils/reel";
import { getWorkshop } from "@/utils/workshop";

const xml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const absolute = (path: string) => xml(new URL(path, SITE.website).href);

export const GET: APIRoute = () => {
  const entries = [false, true].flatMap((es) =>
    [getReel(es), getWorkshop(es)].map(
      (film) => `  <url>
    <loc>${absolute(film.path)}</loc>
    <video:video>
      <video:thumbnail_loc>${absolute(film.poster)}</video:thumbnail_loc>
      <video:title>${xml(SITE.author + " | " + film.title)}</video:title>
      <video:description>${xml(film.description)}</video:description>
      <video:content_loc>${absolute(film.file)}</video:content_loc>
      <video:duration>${Math.round(film.duration)}</video:duration>
    </video:video>
  </url>`
    )
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries.join("\n")}
</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  );
};
