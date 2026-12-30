import type { APIRoute } from "astro";
import { SITE } from "@/config";
import { links } from "@/data-links";
import { absolute } from "@/utils/markdownPages";

export const GET: APIRoute = () =>
  new Response(
    `# ${SITE.author}

> ${SITE.desc}

## English

- [Selected work](${absolute("/index.md")})
- [Biography](${absolute("/about.md")})
- [Video transcript and project sources](${absolute("/reel.md")})
- [The phone workshop, with participant interviews](${absolute("/workshop.md")})
- [Writing](${absolute("/posts.md")})

## Español

- [Proyectos](${absolute("/es/index.md")})
- [Trayectoria](${absolute("/es/about.md")})
- [Video, transcripción y fuentes](${absolute("/es/reel.md")})
- [Taller desde el celular y entrevistas](${absolute("/es/workshop.md")})
- [Artículos](${absolute("/es/posts.md")})

## Primary sources

- [OpenAI Codex Ambassador directory](${links.regional})
- [Codex para Todos](${links.codex})
- [IADevs](${links.iadevs})
- [DataRisas credits and methods](${links.credits})
- [GitHub](${links.github})
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } }
  );
