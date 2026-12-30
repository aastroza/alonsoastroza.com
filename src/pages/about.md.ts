import type { APIRoute } from "astro";
import { aboutMarkdown } from "@/utils/markdownPages";

export const GET: APIRoute = () => aboutMarkdown(false);
