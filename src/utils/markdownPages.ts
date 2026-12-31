import { readFileSync } from "node:fs";
import { codexAttendance, events } from "@/components/portfolio/events";
import { featuredTalks, otherFilms } from "@/components/portfolio/films";
import { SITE } from "@/config";
import { links } from "@/data-links";
import { getReel } from "./reel";
import { getWorkshop } from "./workshop";
import { writing } from "./writing";

export const absolute = (path: string) => new URL(path, SITE.website).href;

export function markdown(content: string, es = false) {
  return new Response(content.trim() + "\n", {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": es ? "es" : "en",
    },
  });
}

function contact(es: boolean) {
  return `[${es ? "Escríbeme" : "Get in touch"}](${absolute(links.contact(es))}) · [GitHub](${links.github}) · [LinkedIn](${links.linkedin}) · [${es ? "CV" : "Résumé"}](${links.resume})`;
}

export function homeMarkdown(es: boolean) {
  const base = es ? "/es" : "";
  const work = es
    ? `Soy ingeniero de IA en Santiago de Chile y uno de los dos [líderes para América Latina](${links.regional}) del programa de embajadores de Codex de OpenAI.

- Soy el único fundador de [Codex para Todos](${links.codex}). Nuestros talleres y encuentros suman ${codexAttendance} participaciones. En un taller de cuatro horas que dicté desde mi celular, [30 personas crearon aplicaciones desde sus teléfonos](${links.mobileArticle}).
- En el [hackathon Build Games with Codex](${links.gallery}) de Santiago, 80 personas formaron 20 equipos para crear un videojuego en ocho horas.
- Soy el fundador principal de [IADevs](${links.iadevs}). Llevamos nuestra conferencia de IA a Valparaíso, Santiago y Concepción.
- Soy el autor principal de [DataRisas](${links.credits}). Para entender cómo cambia el humor chileno desarrollé un [sistema completamente automatizado](${links.code}) que transcribe rutinas, distingue los chistes e identifica los remates.`
    : `I’m an AI engineer in Santiago, Chile, and one of two [Latin America leads](${links.regional}) for OpenAI’s Codex Ambassador program.

- I’m the sole founder of [Codex para Todos](${links.codex}). We’ve filled ${codexAttendance} seats across workshops and meetups. I taught a four-hour workshop from my phone where [30 people built apps on their own phones](${links.mobileArticle}).
- At [Build Games with Codex in Santiago](${links.gallery}), I brought together 80 builders in 20 teams and gave them eight hours to make a video game.
- I’m the lead founder of [IADevs](${links.iadevs}). We took our AI conference to Valparaíso, Santiago and Concepción.
- I’m the lead author of [DataRisas](${links.credits}). To study how Chilean humor changes, I built a [fully automated system](${links.code}) that transcribes performances, separates jokes from stage chatter and identifies punchlines.`;

  return markdown(
    `# ${SITE.author}

${work}

## ${es ? "Charlas destacadas" : "Featured talks"}

${featuredTalks(es)
  .map(
    ({ title, talkTitle, venue, length, context, href }) =>
      `- [${talkTitle ?? title}](${href}) · ${venue} · ${length}. ${context}`
  )
  .join("\n")}

## ${es ? "Actividades de 2026" : "Events in 2026"}

${events(es)
  .map((item) => `- ${item.date} · [${item.title}](${item.href}) · ${item.city}`)
  .join("\n")}

## ${es ? "Desarrollo de software" : "Engineering"}

[Shiaaa](${links.shiaaaCode}) · [TVTXT](${links.tvtxt}) · [Explorador Constitucional](${links.explorer})

## Videos

- [${getReel(es).title}](${absolute(base + "/reel.md")})
- [${getWorkshop(es).title}](${absolute(base + "/workshop.md")})
${otherFilms(es)
  .map((film) => `- [${film.title}](${film.href})`)
  .join("\n")}

[${es ? "Trayectoria" : "About"}](${absolute(base + "/about.md")}) · [${es ? "Artículos" : "Writing"}](${absolute(base + "/posts.md")}) · [RSS](${absolute("/rss.xml")})

${contact(es)}`,
    es
  );
}

export function aboutMarkdown(es: boolean) {
  const profile = readFileSync(es ? "src/pages/es/about.mdx" : "src/pages/about.mdx", "utf8")
    .replace(/^---[\s\S]*?\r?\n---\s*/, "")
    .replaceAll("](/", "](" + absolute("/"))
    .trim();
  return markdown(`# ${SITE.author}\n\n${profile}\n\n${contact(es)}`, es);
}

export async function writingMarkdown(es: boolean) {
  const lines = [`# ${es ? "Artículos de Alonso Astroza" : "Writing by Alonso Astroza"}`];
  for (const group of await writing(es)) {
    lines.push("", `## ${group.name}`, "");
    let year = "";
    for (const item of group.items) {
      const date = item.date.toISOString().slice(0, 10);
      if (group.lang === "en" && year !== date.slice(0, 4)) {
        year = date.slice(0, 4);
        lines.push("", "### " + year, "");
      }
      const url = item.href.startsWith("/") ? absolute(item.href + ".md") : item.href;
      lines.push(`- ${date} · [${item.title}](${url})`);
    }
  }
  return markdown(lines.join("\n"), es);
}

export function reelMarkdown(es: boolean) {
  const reel = getReel(es);
  const items = reel.chapters.map(
    (item) =>
      `- [${item.label}](${absolute(reel.path)}?t=${item.start}) ${item.text} [${item.link}](${absolute(item.href)})`
  );
  return markdown(
    `# ${SITE.author} | ${reel.title}

${reel.description}

${reel.audioLabel}

[Video](${absolute(reel.file)}) · [${es ? "Subtítulos en inglés" : "English subtitles"}](${absolute(reel.subtitles)})

${items.join("\n")}`,
    es
  );
}

export function workshopMarkdown(es: boolean) {
  const film = getWorkshop(es);
  const text = film.chapters.map(
    (part) =>
      `[${part.label}](${absolute(film.path)}?t=${part.start}) **${part.speaker}**\n\n${part.text}`
  );
  return markdown(
    `# ${SITE.author} | ${film.title}

${film.intro}

[Video](${absolute(film.file)}) · [Ingeniería UDD](${links.mobileArticle}) · [X](${links.mobile})

${film.note}

${text.join("\n\n")}`,
    es
  );
}
