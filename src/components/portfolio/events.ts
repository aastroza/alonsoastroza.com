import { links } from "@/data-links";

// Cumulative attendance confirmed by Alonso, independent of the selected event dates below.
export const codexAttendance = 539;

// Completed events only. The listed October 21 workshop was canceled. Use the public event, recording or
// participant showcase as evidence, never a guest list or registration total.
export function events(es: boolean) {
  const format = new Intl.DateTimeFormat(es ? "es-CL" : "en-US", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  return [
    ["2026-11-23", "Build Games with Codex", "Santiago", links.gallery],
    ["2026-10-20", "DevDay Exchange", "Concepción", "https://luma.com/vum72ikz"],
    ["2026-10-14", "DevDay Exchange", "Santiago", "https://luma.com/lzdlj2a0"],
    ["2026-09-15", "Astra Commons", "Santiago", "https://luma.com/g88a1vhf"],
    [
      "2026-09-05",
      es ? "Taller de ChatGPT Work" : "ChatGPT Work on a phone",
      "Santiago",
      links.mobileArticle,
    ],
    ["2026-07-21", "OpenAI Build Week", "Santiago", "https://luma.com/siyf8e74"],
    [
      "2026-07-20",
      es ? "Codex para Data Science" : "Codex for data science",
      "Santiago",
      links.workshop,
    ],
    [
      "2026-07-14",
      "Codex para Todos",
      "Concepción",
      "https://codexparatodos.com/blog/codex-para-todos-concepcion/",
    ],
    [
      "2026-06-26",
      es ? "ExploraTec · Muestra de proyectos" : "ExploraTec student showcase",
      "Santiago",
      links.showcase,
    ],
    [
      "2026-05-28",
      es ? "Primer taller de Codex para Todos" : "First Codex para Todos workshop",
      "Santiago",
      links.firstWorkshop,
    ],
  ].map(([date, title, city, href]) => ({
    date,
    title,
    city,
    href,
    label: format.format(new Date(date)),
  }));
}
