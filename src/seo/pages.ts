// Editorial guides and trust pages. Written by hand so the site has real, useful prose beyond the word lists.
// Edit freely: text here is rendered in the app and written into the prerendered HTML by the build script.

import type { RouteInfo } from './routes';
import { CONTENT_UPDATED, SITE_CONTACT_EMAIL, SITE_NAME } from './site';
import { ALL_WORDS, RAW_WORDS_DATA } from '../data/words';

const WORD_TOTAL = ALL_WORDS.length.toLocaleString('en-US');
const WORD_DEFINED = RAW_WORDS_DATA.length.toLocaleString('en-US');

const base = {
  tab: 'article' as const,
  filter: {},
};

export const GUIDE_ROUTES: RouteInfo[] = [
  {
    ...base,
    kind: 'guide',
    path: '/guides/',
    title: 'Wordle & Scrabble Guides: 5-Letter Word Strategy',
    description: 'Practical guides to Wordle strategy, Scrabble five-letter words and finding a word from the letters you know.',
    h1: 'Wordle & Scrabble Guides',
    about: [
      'These guides explain how to get more out of five-letter words, whether you are protecting a Wordle streak, hunting for Scrabble points or simply trying to remember a word that is on the tip of your tongue.',
    ],
    faq: [],
    sections: [
      {
        heading: 'All guides',
        links: [
          { label: 'Wordle Strategy: How to Solve in Fewer Guesses', path: '/guides/wordle-strategy/' },
          { label: 'Scrabble Five-Letter Words: Scoring and Tactics', path: '/guides/scrabble-five-letter-words/' },
          { label: 'How to Find a 5-Letter Word From the Letters You Know', path: '/guides/find-a-word-from-letters/' },
          { label: 'Wordle Hints: Clues Without Spoiling the Answer', path: '/guides/wordle-hints/' },
          { label: 'Wordle Hard Mode: Rules, Strategy & Tips', path: '/guides/wordle-hard-mode/' },
          { label: 'Dordle & Quordle: Multi-Word Wordle Strategy', path: '/guides/wordle-variants-dordle-quordle/' },
          { label: '5-Letter Words for Kids: Vocabulary & Games', path: '/guides/5-letter-words-for-kids/' },
          { label: 'Crossword 5-Letter Words: Solve Faster', path: '/guides/crossword-5-letter-words/' },
        ],
      },
    ],
  },
  {
    ...base,
    kind: 'guide',
    path: '/guides/wordle-strategy/',
    title: 'Wordle Strategy: How to Solve in Fewer Guesses',
    description: 'A step-by-step Wordle strategy: pick an opening word, use your second guess well, avoid rhyme traps and know when to use a solver.',
    h1: 'Wordle Strategy: How to Solve in Fewer Guesses',
    published: '2026-10-12',
    crumbs: [{ label: 'Guides', path: '/guides/' }],
    about: [
      'Wordle gives you six guesses to find a hidden five-letter word. Each guess is scored with green tiles for the right letter in the right place, yellow tiles for a letter that is in the word but elsewhere, and grey tiles for letters that are not in the word. Good players treat the first two guesses as information gathering and the rest as elimination.',
    ],
    sections: [
      {
        heading: '1. Choose an opening word with common letters',
        body: [
          'A strong opener tests letters that appear in many words. Vowels such as A, E and O and consonants such as R, S, T, L and N turn up constantly, so words like CRANE, SLATE, ADIEU and AUDIO are popular starters. You do not need the "perfect" word: you need one you can use every day without thinking.',
          'Check our letter frequency charts to see which letters are most common in each of the five positions, then compare that with the list of best Wordle starting words.',
        ],
        links: [
          { label: 'Letter frequency heatmap', path: '/letter-frequency/' },
          { label: 'Best Wordle starting words', path: '/best-wordle-starting-words/' },
        ],
      },
      {
        heading: '2. Use your second guess to test new letters',
        body: [
          'If your opener leaves you with many possible answers, your second guess should usually test five fresh letters instead of repeating grey ones. A guess that cannot be the answer is still valuable if it splits the remaining candidates into small groups. Save the all-in guess for when you are down to a handful of options.',
        ],
      },
      {
        heading: '3. Watch out for rhyme traps',
        body: [
          'Some patterns have many near-identical answers. The ending -IGHT fits EIGHT, FIGHT, LIGHT, MIGHT, NIGHT, RIGHT, SIGHT and TIGHT. The ending -OUND fits BOUND, FOUND, HOUND, MOUND, POUND, ROUND, SOUND and WOUND. If you have green letters on those endings, guessing one candidate at a time can burn all your remaining tries. Instead, play a word that contains several of the missing first letters and eliminates them together.',
        ],
      },
      {
        heading: '4. Handle repeated letters carefully',
        body: [
          'A word like SPEED or HAPPY contains a letter twice. If you guess a word with two of the same letter and only one is marked, the answer contains that letter once. Our list of five-letter words with double letters is useful when a puzzle refuses to fit a normal pattern.',
        ],
        links: [{ label: '5-letter words with double letters', path: '/5-letter-words-with-double-letters/' }],
      },
      {
        heading: '5. Use a solver to learn, not just to cheat',
        body: [
          'After a puzzle, enter your clues into the Wordle Solver and compare the remaining candidates with the word you chose. Seeing how many words your guess eliminated is the fastest way to improve. If you play Hard Mode, remember that every revealed hint must be used in your next guess, which makes the opener and second guess even more important.',
        ],
        links: [
          { label: 'Wordle Solver', path: '/wordle-solver/' },
          { label: 'Wordle practice game', path: '/wordle-practice/' },
        ],
      },
    ],
    faq: [
      {
        q: 'What is the best first word in Wordle?',
        a: 'There is no single best word, but starters built from common letters, such as CRANE, SLATE, ADIEU and AUDIO, work well. Choose one you remember easily and stay consistent so you learn how it performs.',
      },
      {
        q: 'Should I always guess a possible answer?',
        a: 'Not always. When many candidates remain, a guess that cannot be the answer but tests several new letters can eliminate more words than a single likely answer.',
      },
      {
        q: 'Is using a Wordle solver cheating?',
        a: 'That depends on how you want to play. Many people use a solver after the game to review their choices, or only when they are stuck, as they would use a dictionary for a crossword.',
      },
    ],
  },
  {
    ...base,
    kind: 'guide',
    path: '/guides/scrabble-five-letter-words/',
    title: 'Scrabble Five-Letter Words: Scoring and Tactics',
    description: 'How five-letter words score in Scrabble, which tiles are worth the most, and how to use high-value letters and anagrams on your rack.',
    h1: 'Scrabble Five-Letter Words: Scoring and Tactics',
    published: '2026-10-12',
    crumbs: [{ label: 'Guides', path: '/guides/' }],
    about: [
      'Five-letter words are the workhorses of Scrabble. They are long enough to reach bonus squares and short enough to fit on a crowded board. Knowing the tile values and a handful of high-scoring words can change the outcome of a close game.',
    ],
    sections: [
      {
        heading: 'Scrabble tile values',
        body: [
          'In the standard English game, A, E, I, O, U, L, N, S, T and R are worth 1 point. D and G are worth 2. B, C, M and P are worth 3. F, H, V, W and Y are worth 4. K is worth 5, J and X are worth 8, and Q and Z are worth 10. The score shown next to every word on this site is the sum of its base tile values before any premium squares.',
        ],
      },
      {
        heading: 'Premium squares and bonuses',
        body: [
          'Double and triple letter squares multiply a single tile, while double and triple word squares multiply the whole word. Placing a Z or X on a triple letter square, or running a five-letter word across a triple word square, is where most big turns come from. Using all seven tiles from your rack in one turn earns a 50-point bonus.',
        ],
      },
      {
        heading: 'Use high-value letters well',
        body: [
          'Browse the high-scoring five-letter words list for words built around J, Q, X, Z and K. Words that use these tiles with only one or two other letters from your rack are the most practical, because you rarely draw a perfect set. When you hold a Q without a U, look for the rare words that allow it before you decide to swap tiles.',
        ],
        links: [{ label: 'High-scoring 5-letter Scrabble words', path: '/high-scoring-5-letter-scrabble-words/' }],
      },
      {
        heading: 'Unscramble your rack',
        body: [
          'If you hold five promising tiles, the Anagram Solver lists every five-letter word that can be formed from them. It is a quick way to check that you are not missing a better play, and a good way to learn new words between games.',
        ],
        links: [{ label: 'Anagram Solver', path: '/anagram-solver/' }],
      },
      {
        heading: 'Check the dictionary for your game',
        body: [
          'Different Scrabble dictionaries accept different words. North American tournament play uses one list, while the international Collins list is larger. Words With Friends uses its own tile values and its own dictionary, so the same word can score differently. Always confirm a doubtful word in the dictionary your match uses.',
        ],
      },
    ],
    faq: [
      {
        q: 'How many points is a five-letter word worth in Scrabble?',
        a: 'It depends on the letters and the squares you land on. The base value is the sum of the tile points, shown on every word page, and premium squares add to that.',
      },
      {
        q: 'Which tiles are worth the most in Scrabble?',
        a: 'Q and Z are worth 10 points each, J and X are worth 8, and K is worth 5.',
      },
    ],
  },
  {
    ...base,
    kind: 'guide',
    path: '/guides/find-a-word-from-letters/',
    title: 'Find a 5-Letter Word From the Letters You Know',
    description: 'How to search for a five-letter word when you only know some letters: patterns, included and excluded letters, and anagram tricks.',
    h1: 'How to Find a 5-Letter Word From the Letters You Know',
    published: '2026-10-12',
    crumbs: [{ label: 'Guides', path: '/guides/' }],
    about: [
      'Whether you are stuck on a crossword, a Wordle board or a word search, the fastest way forward is to describe what you know and let the dictionary do the filtering. This guide shows the four searches that solve most problems.',
    ],
    sections: [
      {
        heading: '1. Search by pattern',
        body: [
          'If you know some letters in fixed positions, type them into the pattern boxes and leave the rest blank. A pattern such as S _ _ R T matches SHORT, SMART and SPORT. Crossword clues often give you exactly this kind of partial answer.',
        ],
      },
      {
        heading: '2. Add letters that must appear',
        body: [
          'When you know a letter is in the word but not where, add it to the "contains" filter. In Wordle this is a yellow tile. Combine several letters to cut the list quickly, then exclude any letters you have ruled out.',
        ],
      },
      {
        heading: '3. Start or end with a known letter',
        body: [
          'The starting-letter and ending-letter pages list every word that begins or ends the way you need. They are also a quick way to see how common a pattern is. Common endings such as -ER, -ED and -LY each have their own page.',
        ],
        links: [
          { label: 'Words starting with S', path: '/5-letter-words-starting-with-s/' },
          { label: 'Words ending in ER', path: '/5-letter-words-ending-with-er/' },
          { label: 'A-Z directory', path: '/5-letter-words-a-z/' },
        ],
      },
      {
        heading: '4. Unscramble the letters',
        body: [
          'If you have the five letters but not the order, use the Anagram Solver. It shows every dictionary word you can make, with definitions, so you can pick the one that fits the clue.',
        ],
        links: [{ label: 'Anagram Solver', path: '/anagram-solver/' }],
      },
    ],
    faq: [
      {
        q: 'How do I search for a word with a missing letter?',
        a: 'Use the pattern boxes on the Word Finder. Fill in the letters you know in their positions and leave the unknown positions empty.',
      },
    ],
  },
  {
    ...base,
    kind: 'guide',
    path: '/guides/wordle-hints/',
    title: 'Wordle Hints: Clues Without Spoiling the Answer',
    description: 'How to get a Wordle hint that helps without giving the answer away: five hint types, how to use a solver for hints, and when to stop.',
    h1: 'Wordle Hints: Clues Without Spoiling the Answer',
    published: '2026-10-25',
    crumbs: [{ label: 'Guides', path: '/guides/' }],
    about: [
      'A good Wordle hint points you in the right direction and leaves the final discovery to you. This guide explains the five kinds of hint that help most, and how to get them from this site without spoiling the puzzle.',
    ],
    sections: [
      {
        heading: '1. What a good hint tells you (and what it hides)',
        body: [
          'A hint should narrow the field without naming the word. Useful hints reveal a property of the answer, such as its first letter, how many vowels it has, or a pattern it fits. A hint that names the word is not a hint at all, and it ends the puzzle instead of helping you solve it.',
        ],
      },
      {
        heading: '2. Five hint types that do not spoil the puzzle',
        body: [
          'First letter: knowing the opening letter turns thousands of candidates into a few hundred. Vowel count: knowing whether the word has one, two or three vowels rules out whole families at once. Letter position: knowing that a letter sits in the second or fourth position is a strong clue that still leaves many options. Word family: knowing the word rhymes with a group or shares an ending such as -ER or -LY points to a pattern, not a single answer. Part of speech: knowing the answer is a noun, a verb or an adjective helps when several similar words remain.',
        ],
        links: [
          { label: '5-letter words with 2 vowels', path: '/5-letter-words-with-2-vowels/' },
          { label: '5-letter words ending in ER', path: '/5-letter-words-ending-with-er/' },
        ],
      },
      {
        heading: '3. Use the solver as a hint machine',
        body: [
          'Enter your green, yellow and grey clues into the Wordle Solver, but do not read the answer list. Instead, look only at the count of remaining words and at the suggested next guess. A suggested guess that tests several new letters is itself a hint: it tells you which letters are worth checking next, without telling you the answer.',
        ],
        links: [{ label: 'Wordle Solver', path: '/wordle-solver/' }],
      },
      {
        heading: '4. When to take a hint and when to walk away',
        body: [
          'Take a hint when you are stuck with two guesses left and a rhyme trap in front of you, because one wrong guess can end the run. Skip hints when you still have guesses to spend and the puzzle is enjoyable: the satisfaction of Wordle comes from the solve, and a hint taken too early trades that away for nothing.',
        ],
      },
    ],
    faq: [
      {
        q: 'Does this site publish today\'s Wordle answer?',
        a: 'No. This site does not publish daily puzzle answers, so the puzzle stays yours to solve. Use the Wordle Solver with your own clues, or the hint types in this guide, to narrow the answer down yourself.',
      },
      {
        q: 'What is the best first Wordle hint?',
        a: 'The vowel count is usually the most useful first hint, because it splits the dictionary into a few large groups. After that, a known letter position narrows things fastest.',
      },
      {
        q: 'Is using a hint cheating?',
        a: 'That is a personal choice. Most players treat hints the way crossword solvers treat a dictionary: a tool for when you are stuck, not a replacement for playing.',
      },
    ],
  },
  {
    ...base,
    kind: 'guide',
    path: '/guides/wordle-hard-mode/',
    title: 'Wordle Hard Mode: Rules, Strategy & Tips',
    description: 'Wordle Hard Mode explained: the rules that change your guesses, why openers matter more, and tactics for traps and repeated letters.',
    h1: 'Wordle Hard Mode: Rules, Strategy & Tips',
    published: '2026-10-25',
    crumbs: [{ label: 'Guides', path: '/guides/' }],
    about: [
      'Hard Mode adds one rule to Wordle: every guess after the first must use all the letters you have already revealed. That single rule changes which opening words work and how you escape rhyme traps.',
    ],
    sections: [
      {
        heading: '1. The Hard Mode rule, exactly',
        body: [
          'Once a letter is green, it must stay in that position in every later guess. Once a letter is yellow, it must appear somewhere in every later guess. Grey letters are not banned, but reusing them wastes a guess. The game enforces this: a guess that breaks the rule is rejected, so you cannot accidentally waste a turn.',
        ],
      },
      {
        heading: '2. Your opener matters more, not less',
        body: [
          'In normal play a weak opener can be rescued with a free second guess that tests fresh letters. In Hard Mode there are no free guesses: your second word must reuse whatever your opener revealed. Pick an opener built from common letters, such as CRANE, SLATE or RAISE, and use it every day so you learn how it behaves.',
        ],
        links: [
          { label: 'Best Wordle starting words', path: '/best-wordle-starting-words/' },
          { label: 'Letter frequency heatmap', path: '/letter-frequency/' },
        ],
      },
      {
        heading: '3. The rhyme trap is the real boss',
        body: [
          'Endings such as -IGHT, -OUND and -ATCH each fit many words, and Hard Mode forbids the usual escape: a guess that tests several first letters at once, because that guess would not reuse your green letters. The way out is to plan ahead. When you see a trap forming, spend an earlier guess on a word that is still a possible answer and also tests a trap letter, rather than guessing trap candidates one by one.',
        ],
      },
      {
        heading: '4. Repeated letters need extra care',
        body: [
          'A word with a double letter, such as SPEED or LLAMA, is harder in Hard Mode because the game only tells you about the copies you guessed. If one copy is green and the other grey, the answer contains that letter exactly once. Keep a list of double-letter words in mind when a pattern refuses to fit.',
        ],
        links: [{ label: '5-letter words with double letters', path: '/5-letter-words-with-double-letters/' }],
      },
    ],
    faq: [
      {
        q: 'What is the difference between Wordle and Wordle Hard Mode?',
        a: 'Hard Mode requires every later guess to reuse all revealed green and yellow letters. Normal Wordle lets you guess any valid word at any time.',
      },
      {
        q: 'Can you turn Hard Mode off mid-game?',
        a: 'No. The setting applies to the game in progress, so decide before your first guess. You can change it between games.',
      },
      {
        q: 'What is a good Hard Mode starting word?',
        a: 'A word built from common letters in common positions, such as CRANE, SLATE or RAISE. Consistency matters more than the exact choice.',
      },
    ],
  },
  {
    ...base,
    kind: 'guide',
    path: '/guides/wordle-variants-dordle-quordle/',
    title: 'Dordle & Quordle: Multi-Word Wordle Strategy',
    description: 'How Dordle, Quordle and Octordle change Wordle strategy: shared guesses, opener choice, and how to survive eight boards at once.',
    h1: 'Dordle & Quordle: Multi-Word Wordle Strategy',
    published: '2026-10-25',
    crumbs: [{ label: 'Guides', path: '/guides/' }],
    about: [
      'Dordle asks you to solve two Wordle puzzles with shared guesses, Quordle four, and Octordle eight. Every guess counts on every board at once, which changes the strategy completely: a guess that is useless on one board can be the key to another.',
    ],
    sections: [
      {
        heading: '1. How the variants differ from Wordle',
        body: [
          'In Dordle you get seven guesses for two words, in Quordle nine guesses for four words, and in Octordle thirteen guesses for eight words. The boards share your guesses, and each board colours its own tiles. A letter can be green on one board, yellow on another and grey on a third, all from the same guess.',
        ],
      },
      {
        heading: '2. Open with breadth, not depth',
        body: [
          'A good variant opener tests many different letters, because it has to inform several boards at once. Vowel-heavy openers such as ADIEU or AUDIO, followed by a consonant-heavy second guess, usually reveal more across all boards than a single precise word. Avoid early guesses that only help one board.',
        ],
        links: [{ label: 'Best Wordle starting words', path: '/best-wordle-starting-words/' }],
      },
      {
        heading: '3. Solve the easiest board first',
        body: [
          'Work on the board with the most green tiles first. Finishing a board early frees your attention for the rest, and its answer letters are often useful clues for the remaining boards. Leave the board with the fewest clues until last, when the other answers have narrowed it down.',
        ],
      },
      {
        heading: '4. Use the solver board by board',
        body: [
          'This site\'s Wordle Solver handles one board at a time. For a variant, enter the clues from the board you are working on, solve it, then move to the next board. Do not mix clues from different boards into one solver run, because a letter that is green on one board may be grey on another.',
        ],
        links: [{ label: 'Wordle Solver', path: '/wordle-solver/' }],
      },
    ],
    faq: [
      {
        q: 'How many guesses do you get in Quordle?',
        a: 'Nine guesses to solve four five-letter words. Dordle gives seven guesses for two words, and Octordle gives thirteen for eight words.',
      },
      {
        q: 'Is the Wordle Solver useful for Quordle?',
        a: 'Yes, one board at a time. Enter the green, yellow and grey clues for a single board, use the suggestions, then repeat for the next board.',
      },
      {
        q: 'What is the best starting word for Dordle and Quordle?',
        a: 'A word that tests many common letters, such as a vowel-heavy opener followed by a consonant-heavy second guess, works better than a word tuned to a single puzzle.',
      },
    ],
  },
  {
    ...base,
    kind: 'guide',
    path: '/guides/5-letter-words-for-kids/',
    title: '5-Letter Words for Kids: Vocabulary & Games',
    description: 'Five-letter words for kids: how children learn vocabulary through Wordle-style games, spelling practice and classroom word play.',
    h1: '5-Letter Words for Kids: Vocabulary & Games',
    published: '2026-10-25',
    crumbs: [{ label: 'Guides', path: '/guides/' }],
    about: [
      'Five letters is a friendly length for young learners: long enough to be interesting, short enough to hold in memory. This guide shows how parents and teachers can use five-letter words for vocabulary, spelling and reading confidence.',
    ],
    sections: [
      {
        heading: '1. Why five letters works for children',
        body: [
          'Most early reading words are short, and five letters adds just enough challenge to stretch a child without overwhelming them. Words such as APPLE, BRAVE, CLOUD, DANCE and EAGLE are concrete, easy to picture and fun to sound out, which is why they make good first vocabulary targets.',
        ],
      },
      {
        heading: '2. Classroom games that use five-letter words',
        body: [
          'Play a paper version of Wordle: one player picks a word and the others guess, marking letters as right, misplaced or absent. Or run a word-building race where teams make as many five-letter words as they can from a set of letter cards. Both games practise spelling, letter order and patience in a format children enjoy.',
        ],
        links: [{ label: 'Wordle practice game', path: '/wordle-practice/' }],
      },
      {
        heading: '3. Build vocabulary one word family at a time',
        body: [
          'Teach words in families that share a pattern, such as words starting with SH, words ending in -IGHT, or words with double letters. A family gives a child a rule to remember instead of a single spelling, and the word lists on this site are grouped exactly that way.',
        ],
        links: [
          { label: '5-letter words starting with SH', path: '/5-letter-words-starting-with-sh/' },
          { label: '5-letter words with double letters', path: '/5-letter-words-with-double-letters/' },
        ],
      },
      {
        heading: '4. A note on supervision',
        body: [
          'This site hides a small blocklist of vulgar words, but it is not a complete child-safety filter and it is not a school dictionary. As with any website, supervise younger children and use the practice game and word lists together rather than leaving browsing unsupervised.',
        ],
      },
    ],
    faq: [
      {
        q: 'What are some easy 5-letter words for kids?',
        a: 'APPLE, BRAVE, CLOUD, DANCE, EAGLE, HAPPY and MUSIC are concrete, familiar words that children can picture and sound out.',
      },
      {
        q: 'Can children play the Wordle practice game here?',
        a: 'Yes, the practice game is free and unlimited, with no account. Younger children will still benefit from an adult playing alongside them.',
      },
      {
        q: 'Is this site a school dictionary?',
        a: 'No. It is a word-game reference with short, plain definitions for familiar words. For schoolwork, check words against a school dictionary as well.',
      },
    ],
  },
  {
    ...base,
    kind: 'guide',
    path: '/guides/crossword-5-letter-words/',
    title: 'Crossword 5-Letter Words: Solve Faster',
    description: 'How to solve crossword clues that need a five-letter word: pattern-first searching, crossing letters, and common crossword fill.',
    h1: 'Crossword 5-Letter Words: Solve Faster',
    published: '2026-10-25',
    crumbs: [{ label: 'Guides', path: '/guides/' }],
    about: [
      'Five-letter answers are everywhere in crosswords, from quick puzzles to cryptic grids. The fastest way to find one is to work from the pattern the crossing answers give you, not from the clue alone.',
    ],
    sections: [
      {
        heading: '1. Start from the pattern, not the clue',
        body: [
          'A clue such as "large bird" could be EAGLE or RAVEN, but a pattern such as _ A _ E _ narrows it at once. Fill in every crossing letter you are sure about, then search that exact pattern. The pattern boxes on the Word Finder are built for this: one box per position, blanks where you know nothing.',
        ],
        links: [{ label: 'Word Finder', path: '/' }],
      },
      {
        heading: '2. Learn the common crossword fill',
        body: [
          'Crosswords reuse a small set of five-letter words because they fit awkward letter combinations. Watch for EERIE, OUIJA, ADIEU, ALIBI and ETUDE: words packed with vowels that constructors reach for again and again. Recognising them saves minutes on every puzzle.',
        ],
      },
      {
        heading: '3. Use crossings before guessing',
        body: [
          'One extra crossing letter can cut a candidate list from hundreds to a handful. If you are torn between two answers, solve a crossing clue first instead of guessing. A single confirmed letter in the second or fourth position is often worth more than a clever reading of the clue.',
        ],
        links: [{ label: '5-letter words with A as the second letter', path: '/5-letter-words-with-a-as-second-letter/' }],
      },
      {
        heading: '4. Unscramble when the letters are jumbled',
        body: [
          'Some clues give you the letters in the wrong order, especially in anagram-style clues. Enter them into the Anagram Solver, with a blank tile if one letter is missing, and check each result against the clue before writing it in.',
        ],
        links: [{ label: 'Anagram Solver', path: '/anagram-solver/' }],
      },
    ],
    faq: [
      {
        q: 'How do I find a 5-letter crossword answer with missing letters?',
        a: 'Put the known letters into the pattern boxes in their positions and leave the rest blank. The Word Finder returns every word that fits.',
      },
      {
        q: 'What are the most common 5-letter crossword answers?',
        a: 'Vowel-heavy words such as EERIE, OUIJA, ADIEU and ALIBI appear often because they fit the letter patterns constructors need.',
      },
      {
        q: 'Can I use the Wordle Solver for crosswords?',
        a: 'Yes, for pattern-style clues: treat known letters as green, letters you know are in the word as yellow, and ruled-out letters as grey.',
      },
    ],
  },
];

const contactSection = SITE_CONTACT_EMAIL
  ? [{ heading: 'Email', body: [`You can reach us at ${SITE_CONTACT_EMAIL}.`] }]
  : [];

export const STATIC_ROUTES: RouteInfo[] = [
  {
    ...base,
    kind: 'page',
    path: '/about/',
    title: `About ${SITE_NAME}: Our Word List and Method`,
    description: 'How the 5-letter word list is built, how scores are calculated and why some words are hidden. An independent tool for Wordle, Scrabble and crossword fans.',
    h1: `About ${SITE_NAME}`,
    about: [
      `${SITE_NAME} is a free, independent reference for five-letter English words. It combines a searchable word list with a Wordle solver, an anagram solver, a practice game and a letter frequency study.`,
    ],
    sections: [
      {
        heading: 'How the word list works',
        body: [
          `The dictionary currently holds ${WORD_TOTAL} five-letter words. ${WORD_DEFINED} of them have a hand-written definition, a part of speech and an example sentence; the rest are accepted game words that are listed without a definition yet. Every word now has its own page: defined words show their definition and example, and every page shows Scrabble and Words With Friends scores, letter pattern, anagrams and related words. The number of defined words grows as entries are added.`,
          'Scrabble and Words With Friends scores are added up from each game\'s own tile values, which differ slightly between the two games. They are shown as base scores, before any bonus squares or bingo bonuses.',
        ],
      },
      {
        heading: 'Where the definitions come from',
        body: [
          'Definitions and example sentences are written in plain, original wording for this site rather than copied from a commercial dictionary. They aim to give the everyday meaning first and then any common second meaning, so they are shorter than a full dictionary entry and do not replace one.',
        ],
      },
      {
        heading: 'What is filtered out',
        body: [
          'A short blocklist hides a small number of vulgar and offensive words so they do not appear in results. The list is not exhaustive and the site is not a complete tournament dictionary, so supervise young children as you would with any website.',
        ],
      },
      {
        heading: 'Independence',
        body: [
          'Wordle is a trademark of The New York Times Company, and Scrabble is a trademark of Hasbro and Mattel. This site is not affiliated with or endorsed by them.',
        ],
      },
      {
        heading: 'Corrections and suggestions',
        body: ['If you find a wrong definition, a missing word or a bug, please tell us so we can fix it.'],
        ...(SITE_CONTACT_EMAIL ? { links: [{ label: 'Contact', path: '/contact/' }] } : {}),
      },
    ],
    faq: [],
  },
  ...(SITE_CONTACT_EMAIL
    ? [
        {
          ...base,
          kind: 'page' as const,
          path: '/contact/',
          title: `Contact ${SITE_NAME}`,
          description: 'Report a wrong definition, suggest a word or ask a question about the 5-letter word finder.',
          h1: `Contact ${SITE_NAME}`,
          about: ['Questions, corrections and suggestions are welcome. Please include the word or page address so we can find it quickly.'],
          sections: contactSection,
          faq: [],
        } satisfies RouteInfo,
      ]
    : []),
  {
    ...base,
    kind: 'page',
    path: '/privacy-policy/',
    title: `Privacy Policy | ${SITE_NAME}`,
    description: 'What data this site collects, how saved words are stored in your browser and how to contact us about privacy.',
    h1: 'Privacy Policy',
    updated: CONTENT_UPDATED,
    about: [`This policy explains what ${SITE_NAME} does with information when you use the site. Last updated ${CONTENT_UPDATED}.`],
    sections: [
      {
        heading: 'Information we collect',
        body: [
          'The site does not ask you to create an account and does not ask for your name or email address. Words you save with the bookmark button, and your practice-game statistics, are stored in your own browser using local storage and never leave your device. You can remove them at any time by clearing the site\'s data in your browser.',
        ],
      },
      {
        heading: 'Fonts and hosting',
        body: [
          'To display text in the Inter typeface, your browser requests font files from Google Fonts. Google receives your IP address and basic browser details as part of that request, as with any file loaded from another company\'s server; its handling of that data is covered by Google\'s own privacy policy. Like all websites, our hosting provider may also keep ordinary server logs (such as IP address and pages requested) for security and reliability.',
        ],
      },
      {
        heading: 'Cookies and analytics',
        body: [
          'The site itself does not set cookies and does not use analytics or advertising services. If that changes, this page will be updated first to name the service and explain how to opt out.',
        ],
      },
      {
        heading: 'Third-party links',
        body: ['Pages may link to other websites. We are not responsible for the privacy practices of other sites.'],
      },
      {
        heading: 'Changes to this policy',
        body: ['We may update this policy from time to time. The date at the top shows when it last changed.'],
      },
    ],
    faq: [],
  },
  {
    ...base,
    kind: 'page',
    path: '/cookie-policy/',
    title: `Cookie Policy | ${SITE_NAME}`,
    description: 'How 5-Letter Words uses cookies and browser storage: the site itself sets no cookies, and saved words stay in your own browser.',
    h1: 'Cookie Policy',
    updated: CONTENT_UPDATED,
    about: [`This page explains what ${SITE_NAME} stores in your browser. Last updated ${CONTENT_UPDATED}.`],
    sections: [
      {
        heading: 'The site itself sets no cookies',
        body: [
          'Using the word finder, solvers and practice game does not place any cookie on your device, and the site does not run analytics or advertising services that would set their own cookies. If that ever changes, this page will be updated first to name the service.',
        ],
      },
      {
        heading: 'Browser storage instead of cookies',
        body: [
          'Words you save with the bookmark button and your practice-game statistics are stored in your own browser using local storage. That data never leaves your device, is not sent to any server, and can be removed at any time by clearing the site\'s data in your browser settings.',
        ],
      },
      {
        heading: 'Fonts loaded from Google',
        body: [
          'To display the Inter typeface, your browser requests font files from Google Fonts. Google does not set a cookie for that request, but it does receive your IP address and basic browser details as part of loading any file from its servers, as described in the Privacy Policy.',
        ],
      },
      {
        heading: 'Changes to this policy',
        body: ['We may update this policy from time to time. The date at the top shows when it last changed.'],
      },
    ],
    faq: [],
  },
  {
    ...base,
    kind: 'page',
    path: '/terms/',
    title: `Terms of Use | ${SITE_NAME}`,
    description: `The terms for using ${SITE_NAME}: free personal use, no guarantees of word validity and our trademark notice.`,
    h1: 'Terms of Use',
    updated: CONTENT_UPDATED,
    about: [`By using ${SITE_NAME} you agree to these simple terms. Last updated ${CONTENT_UPDATED}.`],
    sections: [
      {
        heading: 'Use of the site',
        body: ['The site is free for personal and educational use. Please do not attempt to disrupt it or copy large parts of the word list for resale.'],
      },
      {
        heading: 'No guarantee of word validity',
        body: [
          'Word lists are provided for reference. Official game dictionaries differ and change over time, so we cannot guarantee that a word is accepted in any specific game or tournament.',
        ],
      },
      {
        heading: 'Our content',
        body: ['The definitions, guides and explanations on this site are original and protected by copyright. You may quote short passages with a link back to the page, but please do not republish the word list or guides in bulk.'],
      },
      {
        heading: 'Provided as is',
        body: ['The site and its word lists are provided as is, without warranties of any kind. We work to keep them accurate but are not liable for losses that result from relying on them, for example a word that is rejected in a game.'],
      },
      {
        heading: 'Trademarks',
        body: ['Wordle, Scrabble and Words With Friends are trademarks of their respective owners. This site is not affiliated with them.'],
      },
      {
        heading: 'Changes',
        body: ['We may update these terms. The date at the top shows when they last changed, and continued use of the site means you accept the current version.'],
      },
    ],
    faq: [],
  },
];
