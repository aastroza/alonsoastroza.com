// Run against the production output, including the Pagefind index. No network requests.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { parse } from "parse5";

const read = (file) => readFileSync("dist/" + file, "utf8");
const site = new URL(read("robots.txt").match(/Sitemap:\s*(\S+)/)[1]).origin;
const absolute = (path) => new URL(path, site).href;
const files = readdirSync("dist", { recursive: true }).map((file) => file.replaceAll("\\", "/"));
const pages = new Map();
const failures = [];
const refs = [];
const published = new Set();
const sitemap = new Set();
const titles = new Set();
const videoPages = new Map();
const featuredTalks = new Map();
const contactForms = new Set();
const deploy = JSON.parse(readFileSync("vercel.json", "utf8"));
const markdownVary = deploy.headers
  .filter((rule) => rule.headers.some((h) => h.key === "Vary" && h.value.includes("Accept")))
  .map((rule) => new RegExp("^" + rule.source + "$"));
const check = (ok, message) => {
  if (!ok) failures.push(message);
};

// These paths already have HTML files, so only pre-filesystem routes can select Markdown.
function markdownPath(path, accept) {
  for (const rule of deploy.routes ?? []) {
    const header = rule.has?.find((h) => h.type === "header" && h.key === "accept");
    if (!header || !new RegExp(header.value).test(accept)) continue;
    const source = new RegExp(rule.src);
    if (source.test(path)) return path.replace(source, rule.dest);
  }
}

function* walk(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* walk(child);
}

for (const file of files.filter((f) => /^sitemap-\d+\.xml$/.test(f))) {
  for (const [, url] of read(file).matchAll(/<loc>([^<]+)<\/loc>/g)) {
    check(new URL(url).origin === site, "Sitemap host mismatch for " + url);
    sitemap.add(new URL(url).pathname);
  }
}

for (const file of files.filter((f) => f.endsWith(".html"))) {
  const path = ("/" + file).replace(/\/index\.html$/, "") || "/";
  const elements = [...walk(parse(read(file)))];
  const nodes = elements.map((node) => ({
    tag: node.tagName,
    attrs: Object.fromEntries(node.attrs.map((attr) => [attr.name, attr.value])),
    text: node.childNodes[0]?.value,
  }));
  const all = (tag) => nodes.filter((node) => node.tag === tag);
  const meta = (name) =>
    all("meta").find(({ attrs }) => (attrs.name || attrs.property) === name)?.attrs.content;
  const findLink = (key, value) =>
    all("link").find(({ attrs }) => attrs[key] === value)?.attrs.href;
  const checkPage = (ok, message) => check(ok, path + " · " + message);

  const refresh = all("meta").find((n) => n.attrs["http-equiv"] === "refresh");
  if (refresh) {
    refs.push([path, refresh.attrs.content.split(/url=/i)[1]]);
    checkPage(!sitemap.has(path), "redirect in sitemap");
    continue;
  }

  const ids = nodes.map((n) => n.attrs.id).filter(Boolean);
  pages.set(path, new Set(ids));
  checkPage(ids.length === new Set(ids).size, "duplicate HTML IDs");
  checkPage(all("h1").length === 1, "expected a single heading");
  const title = all("title")[0]?.text;
  checkPage(title && !titles.has(title), "missing or duplicate title");
  titles.add(title);
  checkPage(meta("description"), "missing description");

  const hidden = meta("robots")?.includes("noindex");
  const canonical = findLink("rel", "canonical");
  const es = path === "/es" || path.startsWith("/es/");
  const unprefixed = es ? path.slice(3) || "/" : path;
  const contact = (es ? "/es" : "/") + "#contact";
  // Keep visitors in the right language. Sharing an article by email has no recipient.
  const links = all("a").map((link) => link.attrs.href);
  checkPage(links.includes(contact), "missing localized contact link");
  checkPage(!links.some((href) => /^mailto:[^?]/i.test(href)), "exposed contact address");
  if (unprefixed === "/") {
    const frames = all("iframe").filter(({ attrs }) =>
      attrs.src?.startsWith("https://tally.so/embed/")
    );
    const embed = frames[0]?.attrs;
    const id = embed && new URL(embed.src).pathname.split("/").pop();
    checkPage(
      frames.length === 1 && id && embed.title && embed.loading === "lazy",
      "expected one named, lazy-loaded Tally form"
    );
    checkPage(links.includes("https://tally.so/r/" + id), "missing direct form link");
    if (id) contactForms.add(id);
  }
  const markdown = findLink("type", "text/markdown");
  if (markdown) {
    for (const accept of ["text/markdown", "text/markdown, text/html;q=0.8"]) {
      checkPage(
        markdownPath(path, accept) === new URL(markdown).pathname,
        "Markdown routing disagrees with alternate"
      );
    }
    for (const accept of ["*/*", "text/html", "text/markdown;q=0", "text/html, text/markdown"]) {
      checkPage(!markdownPath(path, accept), "unexpected Markdown response for " + accept);
    }
    checkPage(
      markdownVary.some((rule) => rule.test(path)),
      "missing Vary header for Markdown"
    );
  }
  checkPage(all("html")[0]?.attrs.lang === (es ? "es" : "en"), "wrong language");
  checkPage(
    hidden || (canonical && canonical === meta("og:url")),
    "canonical and Open Graph disagree"
  );
  if (!hidden && new URL(canonical).origin === site) {
    checkPage(canonical === absolute(path), "unexpected canonical URL");
    published.add(path);
  }
  if (["/", "/about", "/posts", "/reel", "/search", "/workshop"].includes(unprefixed)) {
    for (const lang of ["en", "es", "x-default"]) {
      const expected = lang === "es" ? "/es" + (unprefixed === "/" ? "" : unprefixed) : unprefixed;
      checkPage(findLink("hreflang", lang) === absolute(expected), "invalid alternate " + lang);
    }
    if (!hidden) {
      const md = unprefixed === "/" ? (es ? "/es/index.md" : "/index.md") : path + ".md";
      checkPage(markdown === absolute(md), "wrong Markdown alternate");
      if (existsSync("dist" + md)) {
        const text = read(md.slice(1));
        checkPage(!text.includes("](/"), "relative link in standalone Markdown");
        if (["/", "/about", "/reel"].includes(unprefixed)) {
          checkPage(text.includes(absolute(contact)), "wrong contact link in Markdown");
        }
      }
    }
  }
  for (const node of nodes) {
    for (const key of ["href", "src", "poster"]) {
      if (node.attrs[key]) refs.push([path, node.attrs[key]]);
    }
    if (node.tag === "img") checkPage("alt" in node.attrs, "missing image alt text");
  }
  checkPage(meta("og:image") && meta("og:image") === meta("twitter:image"), "missing social image");
  refs.push([path, meta("og:image")]);

  if (all("main").some((m) => "data-pagefind-body" in m.attrs)) {
    const text = all("script").find((node) => node.attrs.type === "application/ld+json")?.text;
    const graph = text ? JSON.parse(text)["@graph"] : [];
    const person = graph.find((n) => n["@type"] === "Person");
    checkPage(person?.["@id"] === absolute("/#alonso"), "missing or inconsistent author ID");
    checkPage(
      !person?.email && person?.contactPoint?.url === absolute(contact),
      "author contact metadata must point to the form"
    );
    if (unprefixed === "/") {
      const profile = all("a").find((link) => link.attrs.class?.split(" ").includes("profile"));
      checkPage(
        profile?.attrs.href === (es ? "/es/about" : "/about"),
        "missing localized About button in the introduction"
      );
      const linksIn = (id) => {
        const section = elements[nodes.findIndex((node) => node.attrs.id === id)];
        if (!section) return [];
        return [...walk(section)]
          .filter((node) => node.tagName === "a")
          .map((node) => node.attrs.find((attr) => attr.name === "href")?.value);
      };
      const talks = linksIn("talks").filter((url) =>
        url?.startsWith("https://www.youtube.com/watch?")
      );
      const videos = linksIn("playlist");
      const related = graph.find((node) => node["@type"] === "WebPage")?.relatedLink ?? [];
      const index = read(es ? "es/index.md" : "index.md");
      checkPage(
        new Set(talks).size === 3 && talks.length === 3,
        "expected three distinct recorded talks"
      );
      for (const [position, url] of talks.entries()) {
        checkPage(videos[position] === url, "recording order differs from featured talks");
        checkPage(
          related.includes(url) && index.includes(url),
          "missing featured talk in JSON-LD or Markdown"
        );
      }
      featuredTalks.set(es ? "es" : "en", talks);
    }
    if (unprefixed === "/reel") {
      const video = graph.find((n) => n["@type"] === "VideoObject");
      const defaultVideo = all("source").find(
        ({ attrs }) => attrs.type === "video/mp4" && !attrs.media
      );
      checkPage(video?.contentUrl === absolute(defaultVideo?.attrs.src), "video URL mismatch");
      const fallback = all("a").find((link) => link.attrs.href?.endsWith(".mp4"));
      checkPage(
        fallback &&
          fallback.attrs.href !== defaultVideo?.attrs.src &&
          fallback.attrs.target === "_blank" &&
          "data-astro-reload" in fallback.attrs,
        "missing standalone MP4 fallback"
      );
      checkPage(
        all("source").some(({ attrs }) => attrs.media && attrs.type === "video/mp4"),
        "missing portrait edit"
      );
      const tracks = all("track").filter(({ attrs }) =>
        ["subtitles", "captions"].includes(attrs.kind)
      );
      const subtitles = tracks[0]?.attrs;
      checkPage(
        tracks.length === 1 &&
          subtitles.kind === "subtitles" &&
          subtitles.srclang === "en" &&
          "default" in subtitles === !es,
        "expected English subtitles, enabled by default only on the English page"
      );
      checkPage(
        video?.inLanguage === "es" && !("muted" in (all("video")[0]?.attrs ?? {})),
        "wrong audio language or muted narration"
      );
      const file = subtitles?.src;
      checkPage(
        file && video?.caption?.inLanguage === "en" && video.caption.contentUrl === absolute(file),
        "invalid English subtitle metadata"
      );
      if (file && existsSync("dist" + file)) {
        const cues = read(file.slice(1))
          .trim()
          .split(/\r?\n\r?\n/)
          .slice(1)
          .map((block) => block.split(/\r?\n/));
        const times = cues.map(([stamp]) => stamp.split(" --> "));
        checkPage(
          times.length > 0 &&
            times.every(
              ([start, end], index) =>
                start >= "00:00:00.000" &&
                start < end &&
                end <= "00:00:36.000" &&
                (!index || times[index - 1][1] <= start)
            ),
          "subtitles overlap or exceed the reel duration"
        );
        if (!es) {
          checkPage(
            cues.map((cue) => cue.slice(1).join(" ")).join(" ") === video?.transcript,
            "English subtitles differ from the translated transcript"
          );
        }
      }
    }
    if (unprefixed === "/reel" || unprefixed === "/workshop") {
      const video = graph.find((n) => n["@type"] === "VideoObject");
      const player = all("video")[0]?.attrs;
      checkPage(
        all("div").some(({ attrs }) => "data-playback-help" in attrs && "hidden" in attrs),
        "missing on-demand playback recovery"
      );
      checkPage(
        player && "controls" in player && "playsinline" in player && player.preload === "none",
        "watch page needs native controls and on-demand video"
      );
      checkPage(video?.thumbnailUrl === absolute(player?.poster), "video poster mismatch");
      checkPage(video?.contentUrl === meta("og:video"), "Open Graph video URL mismatch");
      videoPages.set(absolute(path), video);
      if (unprefixed === "/workshop") {
        checkPage(video?.contentUrl === absolute(player?.src), "workshop URL mismatch");
        checkPage(video?.inLanguage === "es", "workshop audio language");
      }
      checkPage(video?.duration === `PT${player?.["data-duration"]}S`, "video duration mismatch");
      const chapters = all("a").filter((n) => "data-start" in n.attrs);
      checkPage(
        video?.hasPart?.length && video.hasPart.length === chapters.length,
        "chapter mismatch"
      );
      for (const [index, clip] of (video?.hasPart ?? []).entries()) {
        checkPage(
          clip.startOffset === (video.hasPart[index - 1]?.endOffset ?? 0) &&
            clip.startOffset < clip.endOffset &&
            clip.endOffset <= Number(player?.["data-duration"]),
          "invalid chapter boundaries"
        );
        checkPage(clip.url === absolute(chapters[index].attrs.href), "chapter URL mismatch");
        checkPage(
          clip.startOffset === Number(chapters[index].attrs["data-start"]),
          "chapter time mismatch"
        );
      }
    }
  }
}

check(contactForms.size === 2, "expected separate English and Spanish contact forms");
const csp = deploy.headers
  .flatMap((rule) => rule.headers)
  .find((header) => header.key === "Content-Security-Policy")?.value;
check(
  csp
    ?.match(/frame-src\s+([^;]+)/)?.[1]
    .split(/\s+/)
    .includes("https://tally.so"),
  "Tally is missing from the frame policy"
);

const videoIndex = read("sitemap-videos.xml");
check(
  read("robots.txt").includes(absolute("/sitemap-videos.xml")),
  "Video sitemap missing from robots.txt"
);
const listings = [...videoIndex.matchAll(/<url>([\s\S]*?)<\/url>/g)];
check(
  listings.length === videoPages.size && videoPages.size === 4,
  "Unexpected video sitemap size"
);
for (const [url, video] of videoPages) {
  const entry = listings.find(([, section]) => section.includes(`<loc>${url}</loc>`))?.[1] ?? "";
  check(
    entry.includes(`<video:content_loc>${video.contentUrl}</video:content_loc>`),
    "Missing video file for " + url
  );
  check(
    entry.includes(`<video:thumbnail_loc>${video.thumbnailUrl}</video:thumbnail_loc>`),
    "Missing poster for " + url
  );
}

for (const [from, ref] of refs) {
  if (!ref) {
    failures.push("Empty target on " + from);
    continue;
  }
  const url = new URL(ref, absolute(from));
  if (url.origin !== site) continue;
  const path = decodeURIComponent(url.pathname);
  const exists = pages.has(path) || existsSync("dist" + path);
  check(exists, from + " links to missing " + ref);
  if (url.hash && pages.has(path) && !url.hash.startsWith("#:~:")) {
    check(
      pages.get(path).has(decodeURIComponent(url.hash.slice(1))),
      from + " missing target " + ref
    );
  }
}

check(
  featuredTalks.size === 2 && featuredTalks.get("es")?.join() === featuredTalks.get("en")?.join(),
  "Featured talk links differ between English and Spanish"
);
for (const path of sitemap) check(published.has(path), "Unexpected sitemap path " + path);
for (const path of published) check(sitemap.has(path), "Missing sitemap path " + path);
for (const lang of ["en", "es"]) {
  check(
    files.some((f) => f.startsWith("pagefind/pagefind." + lang + "_")),
    "No search index for " + lang
  );
}
if (failures.length) {
  console.error([...new Set(failures)].join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Verified ${pages.size} HTML pages, ${sitemap.size} sitemap URLs and ${refs.length} references.`
  );
}
