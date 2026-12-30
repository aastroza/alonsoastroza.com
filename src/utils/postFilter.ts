import type { CollectionEntry } from "astro:content";
import { SITE } from "@/config";

// Direct URLs may serve unlisted posts. Drafts must never have routes.
export const isPublished = ({ data }: CollectionEntry<"blog">) =>
  !data.draft &&
  (import.meta.env.DEV || Date.now() > data.pubDatetime.getTime() - SITE.scheduledPostMargin);

const postFilter = (post: CollectionEntry<"blog">) => isPublished(post) && !post.data.unlisted;
export default postFilter;
