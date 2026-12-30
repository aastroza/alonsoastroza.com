import type { APIRoute, GetStaticPaths } from "astro";
import { reelSubtitleTrack, reelVtt } from "@/utils/reel";

export const getStaticPaths = (() => [
  {
    params: { track: reelSubtitleTrack },
    props: { content: reelVtt("subtitles") },
  },
  ...["en", "es"].map((lang) => ({
    params: { track: `reel-descriptions-${lang}` },
    props: { content: reelVtt("descriptions", lang === "es") },
  })),
]) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.content, { headers: { "Content-Type": "text/vtt; charset=utf-8" } });
