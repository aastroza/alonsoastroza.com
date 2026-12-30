import { type CollectionEntry, getCollection } from "astro:content";
import type { APIRoute } from "astro";
import { SITE } from "@/config";
import { getPath } from "@/utils/getPath";
import { absolute, markdown } from "@/utils/markdownPages";
import { isPublished } from "@/utils/postFilter";

export async function getStaticPaths() {
  const posts = await getCollection("blog", isPublished);
  return posts.map((post) => ({
    params: { slug: getPath(post.id, post.filePath, false).slice(1) },
    props: { post },
  }));
}

export const GET: APIRoute = ({ props }) => {
  const { post } = props as { post: CollectionEntry<"blog"> };
  const { title, author, pubDatetime, canonicalURL } = post.data;
  const url = canonicalURL || absolute(getPath(post.id, post.filePath));
  return markdown(`# ${title}

[${author ?? SITE.author}](${url}) · ${pubDatetime.toISOString().slice(0, 10)}

${post.body ?? ""}`);
};
