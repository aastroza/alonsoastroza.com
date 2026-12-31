import { links } from "@/data-links";

export const reelDuration = 36;
export const reelSubtitleTrack = "reel-captions-en";

// One edit drives both players, the accessible tracks, the transcript and VideoObject.
type Cue = [start: number, end: number, words: string];

type Scene = {
  title: string;
  href: string;
  link: string;
  description: string;
  lines: Cue[];
};

export function getReel(es: boolean) {
  const lang = es ? "es" : "en";
  const scenes: Scene[] = [
    {
      title: es ? "El taller desde el celular" : "The phone workshop",
      href: es ? "/es/workshop" : "/workshop",
      link: es ? "Escucha a tres participantes" : "Hear from three participants",
      description: es
        ? "Alonso proyecta su celular en la sala. Una persona le habla al suyo y otra le muestra su pantalla a Alonso."
        : "Alonso projects his phone screen in a lecture hall. One participant speaks into a phone. Another shows Alonso her screen.",
      lines: [
        [
          0.48,
          3.05,
          es
            ? "Hice todo este taller desde mi celular."
            : "I taught this entire workshop\nfrom my phone.",
        ],
        [
          3.38,
          6.25,
          es
            ? "Treinta personas crearon apps con el suyo."
            : "Thirty people built apps\non theirs.",
        ],
      ],
    },
    {
      title: es ? "Alonso Astroza, ingeniero de IA" : "Alonso Astroza, AI engineer",
      href: links.firstWorkshop,
      link: es ? "Mi primer taller de Codex para Todos" : "My first Codex para Todos workshop",
      description: es
        ? "Alonso sonríe a la cámara y luego explica algo frente a una sala de estudiantes."
        : "Alonso smiles at the camera, then gestures as he teaches a class.",
      lines: [
        [
          6.75,
          9.95,
          es
            ? "Soy Alonso Astroza, ingeniero de IA en Chile."
            : "I’m Alonso Astroza,\nan AI engineer from Chile.",
        ],
      ],
    },
    {
      title: es ? "Embajadores de Codex en Latinoamérica" : "Codex Ambassadors in Latin America",
      href: links.regional,
      link: es ? "Directorio de OpenAI" : "OpenAI directory",
      description: es
        ? "En DevDay Exchange en Santiago se ven las acreditaciones, el público, un expositor y conversaciones entre asistentes."
        : "At DevDay Exchange in Santiago, a speaker addresses a packed room and attendees talk with one another.",
      lines: [
        [
          10.52,
          13.98,
          es
            ? "Soy uno de los líderes del programa de embajadores de Codex"
            : "I co-lead OpenAI’s\nCodex Ambassador program",
        ],
        [13.98, 15.47, es ? "para Latinoamérica." : "in Latin America."],
      ],
    },
    {
      title: "Build Games with Codex",
      href: links.gallery,
      link: es ? "Explora los videojuegos" : "Browse the games",
      description: es
        ? "Los equipos trabajan juntos, revisan código y prueban dos videojuegos en sus computadores."
        : "Teams huddle over laptops, review code and test two video games.",
      lines: [
        [
          15.98,
          18.04,
          es ? "En Santiago, desafié a veinte equipos" : "In Santiago,\nI challenged 20 teams",
        ],
        [
          18.04,
          20.92,
          es
            ? "a crear un juego con Codex en ocho horas."
            : "to build a game with Codex\nin eight hours.",
        ],
      ],
    },
    {
      title: es ? "El código de DataRisas" : "The code behind DataRisas",
      href: links.jokeExtractor,
      link: es ? "Ver el código en GitHub" : "See the code on GitHub",
      description: es
        ? "En GitHub, el código de Alonso distingue los chistes de las demás partes de una rutina. Alonso se ríe."
        : "Alonso’s Python code on GitHub distinguishes jokes from other parts of a performance. Alonso laughs.",
      lines: [
        [
          21.5,
          23.72,
          es ? "Quise que una IA contara chistes." : "I tried teaching AI\nto tell jokes.",
        ],
        [24.33, 25.58, es ? "Eran pésimos." : "They were awful."],
      ],
    },
    {
      title: es ? "El buscador de DataRisas" : "Searching DataRisas",
      href: links.findJoke + "?q=virutilla&media=audio",
      link: es ? "Prueba la misma búsqueda" : "Try the same search",
      description: es
        ? "Una búsqueda de «virutilla» en DataRisas encuentra seis clips. Aparecen Bombo Fica y Felipe Parra en Olmué."
        : "A search for “virutilla” in DataRisas returns six clips. Bombo Fica and Felipe Parra perform at Olmué.",
      lines: [
        [25.92, 27.77, es ? "Así nació DataRisas." : "So I built DataRisas."],
        [
          28,
          30.32,
          es
            ? "Mi código encuentra remates automáticamente"
            : "My code automatically\nfinds punchlines",
        ],
        [
          30.32,
          32.79,
          es
            ? "en más de medio siglo de humor chileno."
            : "in over fifty years\nof Chilean comedy.",
        ],
      ],
    },
    {
      title: es ? "Tu próxima aplicación" : "Your next app",
      href: links.contact(es),
      link: es ? "Escríbeme" : "Get in touch",
      description: es
        ? "De vuelta en el taller, un participante levanta su celular para mostrarle la pantalla a Alonso."
        : "Back in the workshop, a participant holds up his phone to show Alonso the screen.",
      lines: [
        [
          32.91,
          35.84,
          es ? "¿Y tú, qué crearías desde tu celular?" : "What would you build\non your phone?",
        ],
      ],
    },
  ];
  const chapters = scenes.map(({ lines, ...scene }, index) => {
    // Start playback just before each spoken phrase, with the full lead-in on the first chapter.
    const start = index ? lines[0][0] : 0;
    return {
      ...scene,
      start,
      label: timestamp(Math.round(start)).slice(3, 8),
      text: lines.map(([, , text]) => text.replaceAll("\n", " ")).join(" "),
    };
  });
  return {
    title: es ? "Mi trabajo en 36 segundos" : "My work in 36 seconds",
    duration: reelDuration,
    audioLabel: es
      ? "Audio en español · Subtítulos opcionales en inglés"
      : "Spanish audio · English subtitles",
    subtitles: `/media/${reelSubtitleTrack}.vtt`,
    intro: es
      ? "Un taller de cuatro horas desde mi celular, veinte equipos creando videojuegos y el código con que estudio el humor chileno."
      : "A four-hour workshop I taught from my phone, twenty teams building games and the code I wrote to study Chilean comedy.",
    description: es
      ? "Alonso Astroza enseña desde su celular, organiza un hackathon con Codex en Santiago y muestra el código y el buscador de DataRisas."
      : "Watch Alonso Astroza teach from his phone, run a Codex game hackathon in Santiago and show the code and search engine behind DataRisas.",
    lang,
    chapters,
    lines: scenes.flatMap((scene) => scene.lines),
    file: "/media/alonso-astroza-36.mp4",
    mobileFile: "/media/alonso-astroza-36-mobile.mp4",
    // The standalone system player can't load our WebVTT, so this copy includes the translation.
    fallbackFile: "/media/alonso-astroza-36-lite.mp4",
    poster: "/media/workshop.webp",
    mobilePoster: "/media/workshop-mobile.webp",
    path: es ? "/es/reel" : "/reel",
  };
}

const timestamp = (seconds: number) => new Date(seconds * 1000).toISOString().slice(11, 23);

export function reelVtt(kind: "subtitles" | "descriptions", es = false) {
  const { chapters, lines } = getReel(kind === "descriptions" && es);
  const cues: Cue[] =
    kind === "descriptions"
      ? chapters.map((chapter, index) => [
          chapter.start,
          chapters[index + 1]?.start ?? reelDuration,
          chapter.description,
        ])
      : lines;
  return (
    "WEBVTT\n\n" +
    cues
      .map(([start, end, text]) =>
        [timestamp(start) + " --> " + timestamp(end), text, ""].join("\n")
      )
      .join("\n")
  );
}
