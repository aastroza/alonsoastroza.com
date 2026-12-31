# Alonso Astroza's Personal Website

This is the source code for my personal website, built with Astro and deployed on Vercel.

## Project Structure

```text
public/               # Static assets (images, fonts, favicon)
src/
  assets/             # Icons and images used in components
  components/         # Reusable UI components
  content/            # Content collections
  layouts/            # Page layouts and templates
  pages/              # Routes and pages
  styles/             # Global styles and CSS
  utils/              # Utility functions
astro.config.mjs      # Astro configuration
vercel.json           # Vercel deployment and CSP configuration
package.json          # Project dependencies and scripts
LICENSE               # Dual license (CC BY 4.0 + MIT)
```

## Commands

| Command         | Action                                      |
| :-------------- | :------------------------------------------ |
| `npm install`   | Installs dependencies                       |
| `npm run dev`   | Starts local dev server at `localhost:4321` |
| `npm run build` | Build the production site to `./dist/`      |
| `npm run preview` | Preview the build locally                  |

## Portfolio

The English homepage lives at `/`. Spanish lives under `/es`. About, writing, search, the reel and the phone workshop have paired URLs. The original articles keep their publication language and their year-based permalinks.

| Where to edit | Content |
| --- | --- |
| `src/data-links.ts` | Contact destinations, GitHub, the Google Drive résumé and evidence links |
| `src/components/Footer.astro` | Localized Tally contact form, direct form link and social profiles |
| `src/components/portfolio/` | Homepage, project narratives, media dialogs and shared watch page |
| `src/components/portfolio/events.ts` | Codex para Todos attendance total, past events, dates and public sources |
| `src/components/portfolio/films.ts` | Featured talks shared by On camera, On stage, Markdown and JSON-LD, plus the other recordings and X post views |
| `src/pages/about.mdx` and `src/pages/es/about.mdx` | English and Spanish biographies |
| `src/utils/writing.ts` | Local blog posts and the selected Substack archive |
| `src/utils/reel.ts` and `public/media/` | Synchronized 16:9 and 4:5 edits of the 36-second film. One timeline generates the English subtitles, bilingual descriptions, chapters, transcripts and video metadata |
| `src/utils/workshop.ts` | UDD phone workshop recap, transcript and speaker timestamps for both languages |
| `src/components/portfolio/Watch.astro` and `ReelMedia.astro` | Watch pages, deep links to chapters and responsive video playback |
| `src/utils/markdownPages.ts` | Text alternatives for the portfolio, profile, writing and both videos |
| `src/components/StructuredData.astro` | Public identity, work, publications and video metadata |
| `src/pages/sitemap-videos.xml.ts` | Four watch pages, one per video and language, advertised in `robots.txt` |

The résumé stays in Google Drive. Update the public link in one place. X post views are a dated snapshot. When refreshing them, update the date in the player. Keep event attendance separate from unique visitors. The DataRisas archive distinguishes recordings, scripts and punchlines.

The two Valdivia thumbnails come from the [9punto5 gallery](https://9punto5.cl/gallery/viernes-13). The [Codex demo](https://9punto5.cl/gallery/viernes-13?photo=13112026-497a3613) and [talk about software as a form of care](https://9punto5.cl/gallery/viernes-13?photo=13112026-497a3649) each link to their standalone recording. The [Duoc UC photos](https://es.linkedin.com/posts/aastrozacl_somosescuelaitduocuc-activity-7339271300785332224-6Cb5) come from Alonso's post about the event. Keep the timestamp on this talk because it is part of a longer broadcast.

Both edits have the same Spanish narration by Alonso and a licensed instrumental mix. The only subtitles are in English, enabled by default on the English site and available through the player controls in Spanish. Separate visual descriptions and transcripts are localized.

The mobile player uses a 576 × 720 cut. The 1280 × 720 cut is for wider screens. Both are progressive MP4s with the index at the front. If playback fails or stalls, the viewer offers a retry and a direct link to a smaller MP4 with English subtitles baked in. When replacing a reel, update all three files, including `alonso-astroza-36-lite.mp4`. Keep the original recordings, music stems, license and review materials outside the repository. If the edit changes, update cue start and end times in `src/utils/reel.ts` and rebuild the WebVTT files and search index.

The UDD recap keeps the Spanish audio and the original subtitles embedded in each language's video. Edit the speaker text and start times in `src/utils/workshop.ts` if the source changes. Use seconds in `?t=` links. The language switch keeps the selected chapter.

## Local checks

Run `npm run build:check` to type-check the site and rebuild the search index. The development server uses the most recent local index. Until the first build, the search page provides project shortcuts.

- `npm run check` checks code style.
- `npm run check:site` checks the compiled HTML, languages, sitemap, structured data, chapter links and internal references in `dist/`.
- `npm run preview` serves that output. Test `/reel?t=26`, `/es/workshop?t=41.5`, `/es#events` and `/es/search?q=humor` to exercise deep links and the localized search.

The production origin is configured in `src/consts.ts`. Navigation, social cards, RSS, the sitemap and JSON-LD use the same origin. Each main page advertises a Markdown alternate. In `vercel.json`, conditional `routes` select Markdown before the CDN resolves static HTML. Ordinary `rewrites` run too late for these paths. After deployment, check both `curl -I https://www.alonsoastroza.com/reel` and `curl -I -H "Accept: text/markdown" https://www.alonsoastroza.com/reel`. Both should return `Vary: Accept` with the requested content type.

## License

This repository uses dual licensing:

- Documentation & Blog Posts: CC BY 4.0
- Code & Code Snippets: MIT

The licenses above cover the writing and code. Photographs, video, music and fonts have separate rights. The reel uses [Soul Hip Hop Podcast Groove by Dagored](https://app.envato.com/music/def8c8b4-bf19-46fd-ae78-73711f815265), licensed through Envato for this portfolio film. Font licenses are in `public/fonts/`.
