import { getCollection } from "astro:content";
import { links } from "@/data-links";
import { getPath } from "./getPath";
import getSortedPosts from "./getSortedPosts";
import { calculateReadingTime } from "./readingTime";

export async function writing(es: boolean) {
  const posts = getSortedPosts(await getCollection("blog"));
  const english = posts.map((post) => ({
    title: post.data.title,
    href: getPath(post.id, post.filePath),
    date: post.data.pubDatetime,
    note: es
      ? calculateReadingTime(post.body ?? "").replace(" read", "")
      : calculateReadingTime(post.body ?? ""),
  }));
  const spanish = [
    ["Soy embajador oficial de Codex en Chile", links.substackCodex, "2026-08-26"],
    [
      "Qué pasa cuando estudiantes de 14 carreras de pregrado construyen software con Agentes de IA",
      links.substackCourse,
      "2026-07-01",
    ],
    [
      "Cómo un agente de IA me ayudó a construir un mazo combo para una carta nueva de Magic: The Gathering",
      links.substackDeck,
      "2026-06-22",
    ],
    ["¿De qué nos reímos los chilenos?", links.substackHumor, "2024-06-11"],
  ].map(([title, href, date]) => ({ title, href, date: new Date(date), note: "Substack" }));
  const enGroup = { name: es ? "En inglés" : "In English", lang: "en", items: english };
  const esGroup = { name: es ? "En español" : "In Spanish", lang: "es", items: spanish };
  return es ? [esGroup, enGroup] : [enGroup, esGroup];
}
