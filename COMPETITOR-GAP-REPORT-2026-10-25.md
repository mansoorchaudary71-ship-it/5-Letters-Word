# Competitor gap report: 5-Letter Words vs 4 competitors

Date: 2026-10-25. Compared against the live sites below (text-fetch research; meta
descriptions and ad/speed behaviour are not observable that way and are flagged, not guessed).
No ranking position is promised by any of this: backlinks and domain age are off-page
advantages that code cannot change.

## 1. The four competitors

| Competitor | What it actually is | Strength | Weakness you can beat |
|---|---|---|---|
| merriam-webster.com/wordfinder | Dictionary brand. Programmatic browse tree: length x letter x starting/ending/containing x 2-4 letter prefixes, thousands of interlinked pages; every word links into MW dictionary definitions. | Unbeatable authority + scale. | Pages carry near-zero prose; homepage is a wall of links before any tool; solver UI is JS-only and thin as a product. |
| 5-letter-words.com | Niche finder. 5- and 6-letter finders, start-with-letter pages, score toggle, cross-promo game (Subway Rush). | Real indexed programmatic pages + a second game for cross-traffic. | List pages are near-duplicate templates (~120 words, only example words changed). No meanings, no strategy depth, no daily content. |
| 5letter-words.io | Content-led finder. ~1,100-word homepage + FAQ, game guides (Wordle, Dordle, Quordle, Crossword, Scrabble), claims 12,975 words. | Longest homepage copy, game-guide breadth. | Generic filler phrasing, thin-trust "10/10 (3 ratings)" block, no programmatic word-list engine visible. |
| 5letterwords.io | Tool-led finder. Claims 13,645 words across NYT Crossplay, Words With Friends, Scrabble US/UK; rack mode, sequence search, next-guess suggestions, score sorting, high-contrast toggles. | Best tool spec of the four. | Weakest indexation: only the homepage surfaced in search; its claimed starts/endings/racks list cluster is unverified or unindexed. |

Ranked strongest overall: Merriam-Webster (authority + scale) > 5-letter-words.com
(indexed niche pages) > 5letterwords.io (best tool, no SEO) > 5letter-words.io
(most words, least differentiation). You cannot out-authority Merriam-Webster; you
out-tool it and out-write all four.

## 2. Your site before this package

637 indexable pages (114 routes + 523 word pages), 3 guides, strong on-page basics
(unique titles/descriptions, canonicals, breadcrumbs, schema, sitemap, robots, noindex
404 page in the generator). Gaps found:

- Coverage: word pages only for the 523 defined words; ~3,700 dictionary words had no page.
- No letter-position pages ("with A as the second letter"), no vowel-count pages
  (except no-vowels / many-vowels), no rare-letter (J/Q/X/Z) list.
- Only 3 guides; no hints, hard-mode, variants, kids or crossword guides.
- No cookie policy page (competitors have one); Contact page hidden (no email set).
- No SearchAction schema (the old audit listed it as "not done": it needs a real search URL).
- No llms.txt (AI-search / answer-engine discoverability).
- The live deploy workflow overwrote the generator's noindex 404 with the home page,
  ran no SEO gates, and set no SITE_URL, so canonicals fell back to example.com.
- Performance drags: hero marquee rendered 64 cards; all five tool chunks were
  preloaded ~1.2 s after load, competing with first paint; unused `motion` dependency.
- Repo clutter (not shipped in this zip): duplicate workflow files at the repo root
  and nested copies (5-Letters-Word*, five-letter-word-finder, home-seo-update,
  seo-update-*) that are not the live project.

## 3. Your site after this package (verified by a real build)

4,407 indexable pages: 215 routes + 4,192 word pages. Build checks: generator
(no duplicate titles/descriptions, no broken internal links), on-page checklist
(all pass), technical checklist 54 passed / 0 failed / 0 skipped, TypeScript clean.
Entry JavaScript 166 KB gzip (budget 250), CSS 11 KB gzip (budget 50).

## 4. Keyword research and topical clusters (what each new page targets)

Intent split: tool pages answer "do it now" queries; list pages answer "give me the
list" queries; guides answer "how/why" queries; word pages answer "what does X mean /
how many points is X" queries.

### Cluster A — Word finder (pillar: home page)
Home targets: 5 letter word finder, 5 letter words, find 5 letter words.
List pages, each its own URL with data-computed copy (counts, top next letters,
top Scrabble words, FAQ):
- Starting with A-Z (26, incl. X now) — "5 letter words starting with [letter]"
- Ending with A-Z (26) — "5 letter words ending in [letter]"
- Containing A-Z (26) — "5 letter words containing [letter]"
- Starting pairs ST/CH/SH/TH/BR/TR/PR/CR/GR/FL/BL/CL and endings ER/ED/LY/ES/AL/ST/NT/NG/TH/CH
- NEW: letter position, 2nd-5th position x A-Z = 90 pages that pass the 10-word
  minimum — "5 letter words with A as the second letter", "...third letter", etc.
  (The 1st position is already the starting-letter pages.)
- NEW: vowel count — exactly 1 vowel (1,428 words), 2 vowels (2,435), 3 vowels (306);
  0 vowels already existed as no-vowels; 4 vowels has only 5 words, so no page
  (thin-page rule kept). Targets: "5 letter words with 2 vowels", etc.
- NEW: rare letters J/Q/X/Z — "5 letter words with Q", "high value scrabble letters".
- Existing: palindromes, double letters, high-scoring Scrabble, many vowels,
  best Wordle starting words.
- Word pages (4,192): "CRANE meaning", "CRANE scrabble score", "[word] anagrams".

### Cluster B — Wordle (pillar: /wordle-solver/)
Targets: wordle solver, wordle helper, wordle hints, wordle hard mode, best wordle
starting words, dordle solver, quordle strategy, wordle practice, letter frequency.
Pages: solver, starting words, letter frequency, practice game, and NEW guides:
wordle hints (clues without spoilers), hard mode, Dordle/Quordle variants.
The solver also ranks next guesses, matching the best competitor tool feature.

### Cluster C — Scrabble & word games (pillar: /anagram-solver/)
Targets: anagram solver, unscramble letters, 5 letter scrabble words, words with
friends cheat, high scoring scrabble words, scrabble word finder.
Pages: anagram solver (racks + ?/* blanks), high-scoring list, rare-letters list,
Scrabble guide. Substring/sequence search is already covered by the finder's
search box (it matches substrings), matching the competitor feature.

### Cluster D — Learn & play (pillar: /guides/)
NEW: 5-letter words for kids (vocabulary + classroom games), crossword 5-letter
words (pattern-first solving, common fill such as EERIE/OUIJA/ADIEU), plus the
existing Wordle strategy, Scrabble and find-a-word guides. Hub: /guides/.

### Cluster E — Trust & discovery
About, Privacy, NEW Cookie Policy, Terms, Sitemap page, llms.txt, SearchAction
schema (home page honours ?q= as a word search), Organization/WebSite/
WebApplication/CollectionPage/ItemList/Article/DefinedTerm/BreadcrumbList/FAQPage
schema as before.

## 5. UI/UX: how this site now beats the four

- Tool-first, not article-first: the finder is above the copy on every list page,
  unlike 5letter-words.io's article-wrapped tool and Merriam-Webster's link wall.
- Finder upgrades: pattern slots prefill from the list page you came from
  (a position page fills its slot); paste a whole pattern (S__RT) to fill all slots;
  vowel filter prefills from vowel pages; new rare-letters preset; ?q= search URLs.
- Meanings where competitors list bare words: defined words show definition, part
  of speech and example on list pages and word pages; every word page shows scores,
  spelling pattern, anagrams and related words (Merriam-Webster only cross-links
  to its dictionary; 5-letter-words.com shows scores only).
- Faster: hero marquee 64 cards -> 24; tool chunks preload after 4 s and never on
  data-saver (was ~1.2 s/idle, competing with first paint); unused `motion`
  dependency removed.
- Cleaner trust surface: no ads, no account, no cookies set by the site itself,
  cookie policy page, visible sitemap page, skip link and focus states kept.

## 6. Deliberately NOT done (honest gaps, not oversights)

- Dictionary size: 4,192 words vs competitors' claimed 12,975 / 13,645. Not fixed
  by inventing words: adding unverified words risks invalid entries. Needs a
  verified full word list (e.g. an open word list) as a data decision, then the
  word-page machinery in this package will absorb it automatically. Related:
  only 3 words start with X in this dictionary.
- Daily Wordle answers: NOT published. This site's stated position is spoiler-free;
  a daily-answer page needs a reliable daily answer source and would change that
  position. The hints guide is the honest substitute: it captures "wordle hint"
  intent without spoiling.
- Other word lengths (3/4/6/7 letters): NOT added. That is a brand decision
  (5-letter-words.com does 6-letter too) and needs word lists per length.
- Dordle/Quordle multi-board solver engine: NOT built. The variants guide is
  included; a shared-guess multi-board engine is a separate component build.
- Contact page: still hidden until a real contact email is set in src/seo/site.ts.
  No email was invented.
- Real domain: the workflow now defaults SITE_URL to the GitHub Pages URL, so
  canonicals are correct even without a custom domain; set repo variable SITE_URL
  (and CUSTOM_DOMAIN) if a custom domain is used.
- Backlinks and domain age: code cannot fix these. Merriam-Webster's lead here is
  structural; the realistic lever is the same as any niche site: useful guides +
  outreach to word-game communities.
