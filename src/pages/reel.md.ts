import type { APIRoute } from "astro";
import { reelMarkdown } from "@/utils/markdownPages";

export const GET: APIRoute = () => reelMarkdown(false);
