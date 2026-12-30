import type { APIRoute } from "astro";
import { workshopMarkdown } from "@/utils/markdownPages";

export const GET: APIRoute = () => workshopMarkdown(false);
