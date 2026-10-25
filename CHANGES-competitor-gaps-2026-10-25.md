# Changes: competitor gaps package — 2026-10-25

Upload the files in this zip to the REPO ROOT (folders src/, public/, scripts/
and .github/ at the top level, exactly as in the zip). Do NOT upload the zip's
folders as a folder, and do NOT re-upload the nested duplicate folders from the
old zip (5-Letters-Word*, five-letter-word-finder, home-seo-update,
seo-update-*). The live workflow is .github/workflows/pages.yml only.

## Changed files (14) + 1 new file

- src/seo/routes.ts — Filter gains pattern + vowels; new tag route for rare
  letters; 90 letter-position list pages (2nd-5th position, 10-word minimum
  enforced); 3 vowel-count list pages (1/2/3 vowels; 4 vowels has only 5 words,
  so no page); single-letter start pages exempt from the 10-word minimum so X
  gets a page (3 words); word pages for ALL 4,192 dictionary words; browse hub
  gains position + vowel sections; sitemap page gains position + vowel sections;
  home "Popular word lists" gains rare-letters + 2-vowel links; filterPath()
  resolves pattern and vowel filters to their pages.
- src/seo/content.ts — wordsForFilter() handles pattern + vowels; describeList()
  gains position + vowel copy; word pages no longer limited to defined words:
  undefined words get a data-built page (spelling, scores, pattern, anagrams,
  related lists) with an honest title ("Score, Anagrams & Wordle Tips", never a
  fake "Meaning"); related links now draw from the whole dictionary.
- src/seo/pages.ts — 5 new guides (wordle-hints, wordle-hard-mode,
  wordle-variants-dordle-quordle, 5-letter-words-for-kids,
  crossword-5-letter-words) + guides-hub links; new /cookie-policy/ page;
  About text corrected (every word now has a page).
- src/seo/site.ts — CONTENT_UPDATED bumped to 2026-10-25.
- src/data/words.ts — new "rare-letters" tag for words containing J, Q, X or Z.
- src/components/WordFinder.tsx — initialPattern (prefills pattern slots from
  list pages), initialSearch (?q=), initialVowelFilter; paste-a-pattern support
  (paste S__RT across slots); rare-letters preset; pattern help text updated.
- src/App.tsx — passes pattern/search/vowel initials into the finder (finder key
  includes them so navigating between list pages remounts correctly); home page
  reads ?q= for search; tool-chunk preload delayed to 4 s and skipped on
  data-saver (was ~1.2 s/idle, competing with first paint).
- src/components/Hero.tsx — marquee 32 words (64 cards) -> 24 words (24 cards).
- src/components/Footer.tsx — footer collections gain rare-letters + many-vowels;
  info links gain Cookie Policy.
- scripts/generate-seo-pages.ts — WebSite SearchAction schema on the home page
  (target /?q={search_term_string}); list rendering links every word from its
  starting-letter page only (see note below); no other rendering change.
- scripts/seo-checklist.mjs — /cookie-policy/ added to the short-legal exemption.
- scripts/content-audit.ts — header comment corrected (every word gets a page).
- package.json — unused `motion` dependency removed (no imports anywhere).
- public/llms.txt — NEW: AI-search summary of tools, lists, guides and word pages.
- .github/workflows/pages.yml — FIXED: removed the step that copied
  dist/index.html over dist/404.html (it turned the noindex 404 into an
  indexable home-page duplicate); build now sets SITE_URL (repo variable when
  set, otherwise the GitHub Pages URL) and CUSTOM_DOMAIN; added an
  `npm run seo:all` gate with SEO_STRICT=1 so a deploy fails on any SEO
  regression instead of shipping it.

## Why list pages link words only from the starting-letter page

Every word page needs exactly one crawlable incoming link. Linking every word on
every list page pushed the three biggest lists (containing-E/S, 2-vowel words)
past the project's 150 KB HTML budget. One home link per word (its starting
letter) keeps every word within 3 clicks of home (home -> start page -> word)
without bloating the big lists. Verified by the technical checker (see below).

## Verification (real build, this package)

- `npm run build` (SITE_URL=https://example.com for local verification only):
  4,407 pages (215 routes + 4,192 word pages), generator checks clean
  (no duplicate titles/descriptions, no broken internal links).
- `npm run seo:all` with SEO_STRICT=1: on-page checklist all pass; technical
  checklist 54 passed, 0 failed, 0 skipped (the two failures found mid-build —
  orphan word pages and 8-click depth — were fixed by the link strategy above
  and the build re-run green).
- `npm run lint` (tsc --noEmit): clean.
- Spot checks: position page title, undefined-word page title
  (ABACK: "Scrabble Score, Anagrams & Wordle Tips"), start-page link to it,
  SearchAction in home HTML, llms.txt in dist, 4,407 URLs in sitemap.xml.
- Entry JavaScript 166 KB gzip (budget 250), CSS 11 KB gzip (budget 50).

## After merging (your steps, not code)

1. Push to main/master. The Action builds, runs the SEO gates, and deploys.
2. Optional: set repo variables SITE_URL (custom domain, full URL, no trailing
   slash) and CUSTOM_DOMAIN if you use a custom domain; otherwise the workflow
   defaults to the GitHub Pages URL and canonicals are correct as-is.
3. Set SITE_CONTACT_EMAIL in src/seo/site.ts to enable the Contact page.
4. Submit <your-domain>/sitemap.xml in Google Search Console and request
   indexing for the home page, /wordle-solver/, /5-letter-words-a-z/ and one
   position page (e.g. /5-letter-words-with-a-as-second-letter/).
5. At leisure, delete from the repo root the inert duplicates deploy.yml,
   main.yml, pages.yml and the nested folders 5-Letters-Word*,
   five-letter-word-finder, home-seo-update, seo-update-* — they are not the
   live project and only confuse merges.
6. Still open (see the gap report): a verified full word list to close the
   4,192 vs ~13k dictionary gap; daily Wordle answers (deliberately not
   published); other word lengths; a multi-board Dordle/Quordle solver engine;
   backlinks/outreach.
