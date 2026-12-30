import type { APIRoute } from "astro";
import { writingMarkdown } from "@/utils/markdownPages";

export const GET: APIRoute = () => writingMarkdown(false);
