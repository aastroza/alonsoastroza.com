import { readFileSync } from "node:fs";
import satori from "satori";
import sharp from "sharp";
import { portraitPath } from "@/components/portfolio/portrait";
import { SITE } from "@/config";

// Keep sharing images available in offline builds. Satori requires WOFF or TTF.
const fonts = [
  { name: "Anton", weight: 400, data: readFileSync("src/assets/fonts/anton.woff") },
  { name: "DM Sans", weight: 700, data: readFileSync("src/assets/fonts/dm700.woff") },
];
const ink = "#161713";
const blue = "#1146d5";
const yellow = "#ffda21";
const paper = "#faf9f5";
const options = { width: 1200, height: 630, fonts };
const line = (children, style) => ({
  type: "div",
  props: { children, style: { display: "flex", ...style } },
});
const headline = {
  fontFamily: "Anton",
  fontWeight: 400,
  fontSize: 136,
  lineHeight: 1.06,
  letterSpacing: -1,
};
const base = {
  flexDirection: "column",
  justifyContent: "center",
  gap: 46,
  fontFamily: "DM Sans",
  fontWeight: 700,
  width: 1200,
  height: 630,
  padding: "58px 64px",
};

async function personCard(es) {
  const picture = await sharp("public/images/work/on-stage.webp")
    .resize(1500)
    .jpeg({ quality: 95 })
    .toBuffer();
  const lettering = await satori(
    line(
      [
        line([line("ALONSO", headline), line(["ASTROZA", line(".", { color: blue })], headline)], {
          flexDirection: "column",
        }),
        line(
          [
            line(es ? "Líder para Latinoamérica" : "Latin America Regional Lead"),
            line("OpenAI Codex Ambassadors"),
          ],
          { fontSize: 34, lineHeight: 1.15, letterSpacing: -1, flexDirection: "column" }
        ),
      ],
      { ...base, color: ink, backgroundColor: paper }
    ),
    options
  );
  return lettering.replace(
    "</svg>",
    `
    <g transform="translate(239 -34) scale(.683)">
      <defs><clipPath id="portrait"><path d="${portraitPath}"/></clipPath></defs>
      <circle cx="935" cy="662" r="431" fill="${yellow}"/>
      <g clip-path="url(#portrait)">
        <image width="1900" height="1267" href="data:image/jpeg;base64,${picture.toString("base64")}"/>
      </g>
      <path d="M725 302q-35-34-68-51M777 222q-23-53-48-81M866 163l-1-55" stroke-linecap="round" fill="none" stroke="${ink}" stroke-width="13"/>
    </g>
    </svg>`
  );
}

/** @param {import("astro:content").CollectionEntry<"blog">} [post] */
export default async function renderCard(post, es = false) {
  if (!post) return personCard(es);
  const { title, author } = post.data;
  return satori(
    line(
      [
        line(title, {
          fontSize: Math.min(106, Math.max(43, 700 / Math.sqrt(title.length))),
          fontWeight: 700,
          lineHeight: 1.04,
          letterSpacing: -3.1,
        }),
        line(author ?? SITE.author, { fontSize: 35, color: yellow }),
      ],
      { ...base, backgroundColor: blue, color: paper }
    ),
    options
  );
}
