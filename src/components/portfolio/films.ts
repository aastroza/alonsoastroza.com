import { links } from "@/data-links";
import { getWorkshop } from "@/utils/workshop";

export type Film = {
  id: string;
  title: string;
  context: string;
  image: string;
  href: string;
  length?: string;
  views?: number;
  direct?: boolean;
  source?: string;
  youtube?: string;
  recording?: { file: string; path: string; poster: string };
};

type Talk = Film & { venue: string; talkTitle?: string; length: string };

export function featuredTalks(es: boolean): Talk[] {
  return [
    {
      id: "codexDemo",
      title: es ? "Le pasé el mouse a Codex" : "I handed the mouse to Codex",
      talkTitle: es ? "La IA sale del chat" : "When AI leaves the chat",
      context: es
        ? "Muestro cinco formas de trabajar con un agente, desde copiar un dibujo en tldraw hasta controlar mi Mac desde el celular."
        : "I show five ways to put an agent to work, from copying a sketch in tldraw to controlling my Mac from my phone.",
      venue: "9punto5 · Valdivia, 2026",
      source: "9punto5",
      image: "9punto5-codex",
      length: "12:51",
      href: links.demo,
      youtube: "OX6exqJ9HIw",
    },
    {
      id: "carrara",
      title: es ? "La app que hice para mi abuela" : "The app I built for my grandmother",
      talkTitle: es ? "Nadie va a usar tu app" : "No one’s going to use your app",
      context: es
        ? "¿Qué cambia cuando diseñas para una sola persona? A partir de la app que hice para mi abuela, hablo del software como una forma de cuidado."
        : "What changes when you design for just one person? Building an app for my grandmother taught me to see software as a form of care.",
      venue: "9punto5 · Valdivia, 2026",
      source: "9punto5",
      image: "9punto5-carrara",
      length: "15:44",
      href: links.carrara,
      youtube: "BPbQhMBRcrM",
    },
    {
      id: "summit",
      title: es ? "¿Puede una IA entender el humor chileno?" : "Can AI understand Chilean humor?",
      context: es
        ? "Intenté enseñarle a una IA a contar chistes. Eran pésimos. Así nació DataRisas, mi proyecto para estudiar cómo cambia el humor chileno."
        : "I tried to teach AI to tell jokes. They were terrible. That experiment became DataRisas, my project to study how Chilean humor changes.",
      venue: "SummIT · Duoc UC, 2025",
      source: "Duoc UC",
      image: "summit",
      length: "20:32",
      href: links.summit,
      direct: true,
    },
  ];
}

export function films(es: boolean): Film[] {
  return [...featuredTalks(es), ...otherFilms(es)];
}

export function otherFilms(es: boolean): Film[] {
  const { file, path, poster } = getWorkshop(es);
  return [
    {
      id: "phone",
      recording: { file, path, poster },
      title: es
        ? "Cuatro horas de taller desde mi celular"
        : "I taught a four-hour workshop from my phone",
      context: es
        ? "Treinta personas crearon apps desde sus propios celulares. En este resumen, tres de ellas cuentan cómo les fue."
        : "Thirty people built apps on their own phones. In this short recap, three of them describe the experience.",
      href: links.mobile,
      image: "phone",
      length: "1:53",
      views: 22840,
    },
    {
      id: "hackathon",
      title: es ? "Ocho horas para crear un videojuego" : "Eight hours to make a game",
      context: es
        ? "Organicé el hackathon Build Games with Codex en Santiago, donde 80 personas formaron 20 equipos. Un equipo convirtió la hora punta del Metro en un videojuego de supervivencia."
        : "I brought 80 builders together in 20 teams for Build Games with Codex in Santiago. One team turned rush hour on the Santiago Metro into a survival game.",
      href: links.recap,
      image: "teams",
      length: "2:17",
      views: 15663,
    },
    {
      id: "iadevs",
      title: es ? "IADevs en tres ciudades" : "Taking IADevs to three cities",
      context: es
        ? "En 2025 llevamos IADevs a Valparaíso, Santiago y Concepción. En este resumen explico por qué quise crear un espacio para quienes trabajan con IA en producción."
        : "In 2025, we took IADevs to Valparaíso, Santiago and Concepción. I explain why I started a conference for people who put AI systems into production.",
      image: "engineers",
      youtube: "N1OlwHkSFd0",
      length: "1:43",
      href: links.iaRecap,
    },
    {
      id: "interview",
      title: es ? "DataRisas en No tan Humanos" : "DataRisas on No tan Humanos",
      context: es
        ? "En No tan Humanos conversamos sobre cómo estudiar el humor con IA y qué aprendimos escuchando las reacciones del público."
        : "On the No tan Humanos podcast, I talk about studying comedy with AI and what we can learn by listening to the audience.",
      image: "podcast",
      youtube: "t1bojrWZeig",
      length: "1:08:25",
      href: links.podcast,
    },
    {
      id: "devday",
      title: es ? "DevDay Exchange en Santiago" : "Inside DevDay Exchange Santiago",
      context: es
        ? "Reuní a la comunidad en las oficinas de Buk para escuchar experiencias de Buk, Transforme y ProChile con Codex y agentes."
        : "I brought the community together at Buk to hear how teams at Buk, Transforme and ProChile use Codex and AI agents.",
      href: links.devday,
      image: "santiago",
      views: 3997,
    },
    {
      id: "lab",
      title: es ? "DataRisas en televisión" : "DataRisas on Chilean television",
      context: es
        ? "All You Need Is LAB, de TV USACH, analiza el humor del Festival de Viña. El segmento comienza en 31:53."
        : "All You Need Is LAB on TV USACH looks at comedy at the Viña del Mar festival. The segment starts at 31:53.",
      href: links.tv,
      image: "tv",
      direct: true,
    },
    {
      id: "beginnings",
      title: es ? "El primer Codex para Todos" : "The first Codex para Todos workshop",
      context: es
        ? "El 28 de mayo de 2026 invité a profesionales de distintas áreas a experimentar con Codex en la UDD. Así empezó la comunidad."
        : "On May 28, 2026, I invited professionals from different fields to try Codex at UDD. That was the start of the community.",
      href: "https://youtube.com/shorts/PmifZOeo3jA",
      image: "first",
      youtube: "PmifZOeo3jA",
      length: "1:01",
    },
  ];
}
