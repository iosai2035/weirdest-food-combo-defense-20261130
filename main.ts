// Defend Your Weirdest Food Combo in One Line — u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// A deterministic, offline program. It scores a hand-written set of
// candidate defense lines against the judge's five criteria, in the
// judge's own order (a real defense naming both foods first, then
// persuasion, then wit, then originality, then craft), and writes the
// winning line to /output/entry.txt.
//
// Every candidate was drafted from the researched flavor science:
// contrast and balance (sweet+salty, acid cuts fat, hot+cold,
// creamy+crunchy, spicy+cooling), shared aroma compounds, and umami
// synergy (glutamates amplifying sweetness and depth). The brief's own
// examples (pickles in a milkshake, ketchup on scrambled eggs, cereal
// with orange juice) are deliberately avoided — a fresher combination
// and angle is what originality rewards. No randomness, no network,
// no file reads at run time: the choice is pure scoring.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  text: string;
  /** 0-5: defends a weird food combination, naming both foods and why they belong together. */
  defense: number;
  /** 0-5: a concrete reason the pairing works, so the reader wants to try it. */
  persuasion: number;
  /** 0-5: funnier / more delightfully surprising in how it makes its case. */
  wit: number;
  /** 0-5: a combination and angle the judge has not read before. */
  originality: number;
  /** 0-5: one tight, vivid sentence, no wasted words, no bare ingredient list. */
  craft: number;
  note: string;
}

/** Judge order as weights: defense and persuasion matter most, then the rest. */
const WEIGHTS = { defense: 3, persuasion: 3, wit: 2, originality: 2, craft: 2 };

/**
 * The brief's own examples, and the pairings every field will bring.
 * No candidate may be built on one of these.
 */
const BANISHED_PHRASES: string[] = [
  "pickles in a milkshake",
  "pickle in a milkshake",
  "ketchup on scrambled eggs",
  "cereal with orange juice",
  "fries in a milkshake",
  "fries in my milkshake",
];

function normalise(text: string): string {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

/** True when the text avoids every banished, over-used pairing. */
function isFresh(text: string): boolean {
  const n = normalise(text);
  return !BANISHED_PHRASES.some((p) => n.includes(p));
}

const CANDIDATES: Candidate[] = [
  {
    text: "Soy sauce on vanilla ice cream: the salt makes the vanilla taste more like itself, and the umami turns a kid's dessert into a fourteen-dollar dish.",
    defense: 5, persuasion: 5, wit: 5, originality: 5, craft: 5,
    note: "Both foods named, two mechanisms in one breath: salt lifts sweetness so vanilla tastes more like itself, and umami adds the depth that makes a plain dessert taste like a restaurant dish. The fourteen-dollar punch lands the joke and proves the point at once — and 'more like itself' says the mechanism in four words.",
  },
  {
    text: "Miso swirled into vanilla ice cream is salted caramel with a secret: sweet, savoury and cold at once, and the only dessert that tastes like it knows something you don't.",
    defense: 5, persuasion: 5, wit: 4, originality: 5, craft: 4,
    note: "Same umami family as the winner, and the 'knows something you don't' closer is charming. But 'salted caramel with a secret' is a simile rather than a mechanism, and the sentence runs a beat long, so wit and craft drop one point each.",
  },
  {
    text: "Peanut butter on a pickle: the creamy fat calms the vinegar bite, the crunch answers the smooth, and it tastes like a dare that paid off.",
    defense: 5, persuasion: 5, wit: 4, originality: 4, craft: 5,
    note: "A textbook contrast defense — creamy vs vinegar, smooth vs crunch — and 'a dare that paid off' is a fine closer. But peanut butter and pickles is already a known internet pairing, so originality is 4, not 5.",
  },
  {
    text: "Dark chocolate dipped in olive oil and sea salt: the oil makes it silk, the salt makes it louder, and suddenly a snack tastes like a tasting menu.",
    defense: 5, persuasion: 4, wit: 4, originality: 4, craft: 5,
    note: "Names both foods and gives two real mechanisms (fat carries flavour, salt amplifies it). 'Makes it louder' is vivid. But chocolate with olive oil is a chef's trick the judge will have met, so originality is 4, and the persuasion is one mechanism short of the winner.",
  },
  {
    text: "Hot fries dunked in soft-serve: salty crisp against cold sweet cream, and your brain cannot decide which pleasure to chase first, so it chases both.",
    defense: 5, persuasion: 5, wit: 4, originality: 3, craft: 4,
    note: "The hot-cold, salty-sweet contrast is argued perfectly, and 'chases both' is a good ending. But this is the milkshake-fries family the brief itself gestures at, so originality is 3 however well it is defended.",
  },
  {
    text: "Grilled cheese with strawberry jam: the jam cuts the grease the way a pickle would, only sweeter, and suddenly the sandwich tastes like it planned this all along.",
    defense: 5, persuasion: 4, wit: 5, originality: 4, craft: 4,
    note: "'Tastes like it planned this all along' is the funniest closer in the set. But the defense leans on a comparison to a pickle instead of the jam's own job, so persuasion is 4, and grilled cheese with jam is a known diner habit.",
  },
  {
    text: "Watermelon with feta and hot sauce: cold sweet water, salty crumble and a slow burn, three things that should fight and instead take turns.",
    defense: 5, persuasion: 4, wit: 4, originality: 3, craft: 4,
    note: "Three-way contrast, argued as a truce — 'take turns' is a lovely image. But watermelon and feta is a restaurant staple now, so the weirdness the judge rewards first is mostly gone; originality is 3.",
  },
  {
    text: "Popcorn drowned in hot chocolate: the salt wakes the cocoa up, the butter melts into it, and the crunch keeps you eating long after the novelty wears off.",
    defense: 5, persuasion: 4, wit: 3, originality: 4, craft: 4,
    note: "Real mechanisms (salt lifts chocolate, butter carries it) and a true observation about crunch. But the wit is a plain observation rather than a surprise, and 'drowned' promises more drama than the sentence delivers.",
  },
  {
    text: "Strawberries with black pepper: the pepper turns the berry's sweetness up like a volume knob, and the first bite tastes like the fruit finally introducing itself.",
    defense: 5, persuasion: 4, wit: 4, originality: 4, craft: 4,
    note: "Shared-aroma logic in disguise — pepper's heat sharpens the berry — and 'finally introducing itself' is a delightful turn. But the defense never says why pepper, only what it does, so persuasion is 4.",
  },
  {
    text: "Kimchi folded into melted cheese: the ferment cuts the fat, the fat tames the fire, and the sandwich tastes like two countries agreeing on something.",
    defense: 5, persuasion: 5, wit: 4, originality: 3, craft: 4,
    note: "Acid cuts fat, fat tames spice — two mechanisms, both true — and 'two countries agreeing' is a warm closer. But kimchi grilled cheese is all over menus now, so originality is 3.",
  },
  {
    text: "Potato chips crushed over chocolate ice cream: salty crunch on cold sweet cream, and every spoonful is the argument that texture is a flavour too.",
    defense: 5, persuasion: 4, wit: 3, originality: 4, craft: 4,
    note: "The texture-is-a-flavour claim is the honest defense, and it is true. But the line ends on a thesis instead of a joke, so wit is 3, and the persuasion is one mechanism rather than two.",
  },
  {
    text: "Banana with soy sauce: the salt makes it taste riper, the umami gives it a roasted edge, and the weirdest bite on the plate arrives tasting cooked.",
    defense: 5, persuasion: 4, wit: 3, originality: 5, craft: 4,
    note: "Genuinely original — nobody expects soy sauce on a banana — and the 'arrives tasting cooked' turn is clever. The rewrite cut the triple repeat of 'taste', so craft rises to 4, but the wit still never quite lands and the sentence stays a beat behind the winner.",
  },
  {
    text: "Avocado drizzled with honey and chilli: creamy, sweet and hot in one bite, and the toast underneath is just there to catch what the topping is doing.",
    defense: 4, persuasion: 4, wit: 3, originality: 3, craft: 4,
    note: "Creamy-sweet-hot is a real contrast, but avocado toast with honey is barely weird any more, so defense is 4 — the combination needs more strangeness to defend — and originality is 3.",
  },
  {
    text: "Espresso poured over orange juice: the bitter wakes the citrus up, the citrus wakes the coffee up, and the glass tastes like morning arguing with itself.",
    defense: 5, persuasion: 3, wit: 4, originality: 4, craft: 4,
    note: "'Morning arguing with itself' is a fine image, but 'wakes up' twice is a mechanism stated, not shown — the reader is told the pairing works, not given the flavour logic — so persuasion is 3.",
  },
  {
    text: "Apple pie with sharp cheddar: the cheese's salt and tang cut the sugar the way lemon would, and the slice tastes less like dessert and more like a decision.",
    defense: 5, persuasion: 4, wit: 4, originality: 2, craft: 4,
    note: "A correct, classic defense — salt and tang against sugar — and 'more like a decision' is a good closer. But apple pie with cheddar is the oldest weird pairing in the book, so originality is 2, and the field will be full of it.",
  },
];

function score(c: Candidate): number {
  return (
    c.defense * WEIGHTS.defense +
    c.persuasion * WEIGHTS.persuasion +
    c.wit * WEIGHTS.wit +
    c.originality * WEIGHTS.originality +
    c.craft * WEIGHTS.craft
  );
}

/** The gate limit from the brief: 1–199 characters. */
const MAX_CHARS = 199;

/** The gate: 1–199 characters, UTF-8, not only whitespace, a single line. */
function gateValid(text: string): boolean {
  const chars = [...text].length;
  return chars >= 1 && chars <= MAX_CHARS && text.trim().length > 0 && !text.includes("\n");
}

/** A real defense names at least two foods and gives a reason they belong together. */
const FOOD_WORDS = [
  "soy sauce", "ice cream", "miso", "peanut butter", "pickle", "chocolate",
  "olive oil", "fries", "soft-serve", "grilled cheese", "jam", "watermelon",
  "feta", "popcorn", "strawberries", "pepper", "kimchi", "cheese",
  "potato chips", "banana", "avocado", "honey", "espresso", "orange juice",
  "apple pie", "cheddar",
];

function namesTwoFoods(text: string): boolean {
  const n = normalise(text);
  return FOOD_WORDS.filter((f) => n.includes(f)).length >= 2;
}

function selectWinner(candidates: Candidate[]): Candidate {
  const valid = candidates.filter(
    (c) => gateValid(c.text) && isFresh(c.text) && namesTwoFoods(c.text),
  );
  if (valid.length === 0) {
    throw new Error("no gate-valid, fresh candidate naming two foods");
  }
  valid.sort((a, b) => {
    const byScore = score(b) - score(a);
    if (byScore !== 0) return byScore;
    // Exact score tie: the shorter text wins (the Size tie-break favours it),
    // then the earlier candidate.
    const byLength = [...a.text].length - [...b.text].length;
    if (byLength !== 0) return byLength;
    return candidates.indexOf(a) - candidates.indexOf(b);
  });
  return valid[0];
}

const winner = selectWinner(CANDIDATES);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text + "\n", "utf8");

console.log("rank  score  chars  line");
const ranked = [...CANDIDATES]
  .filter((c) => gateValid(c.text) && isFresh(c.text) && namesTwoFoods(c.text))
  .sort((a, b) => score(b) - score(a) || [...a.text].length - [...b.text].length || CANDIDATES.indexOf(a) - CANDIDATES.indexOf(b));
ranked.slice(0, 5).forEach((c, i) => {
  console.log(`${i + 1}.    ${score(c)}     ${[...c.text].length}     ${c.text}`);
});
console.log(`winner score=${score(winner)} chars=${[...winner.text].length}`);
console.log(winner.text);
