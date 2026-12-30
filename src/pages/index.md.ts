import type { APIRoute } from "astro";
import { homeMarkdown } from "@/utils/markdownPages";

export const GET: APIRoute = () => homeMarkdown(false);
