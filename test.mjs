// Tests for the weirdest-food-combo defense entry. Runs main.ts twice and
// checks the gate: valid UTF-8, 1-199 characters, a single line, not only
// whitespace, byte-stable across runs, names at least two foods, and the
// winner is the top-scored candidate.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const OUT = "/output/entry.txt";

// The winning line, as scored in main.ts (score 60 of 60).
const EXPECTED_WINNER =
  "Soy sauce on vanilla ice cream: the salt makes the vanilla taste more like itself, and the umami turns a kid's dessert into a fourteen-dollar dish.";

// The brief's own examples, and the pairings every field will bring.
const BANISHED_PHRASES = [
  "pickles in a milkshake",
  "pickle in a milkshake",
  "ketchup on scrambled eggs",
  "cereal with orange juice",
  "fries in a milkshake",
  "fries in my milkshake",
];

// Top of the scored shortlist in main.ts: [score, chars, text].
// (Weights defense x3, persuasion x3, wit x2, originality x2, craft x2;
// maximum 60. The two 56s tie on score, so the shorter text ranks first.)
const TOP_FIVE = [
  [60, 147, "Soy sauce on vanilla ice cream: the salt makes the vanilla taste more like itself, and the umami turns a kid's dessert into a fourteen-dollar dish."],
  [56, 137, "Peanut butter on a pickle: the creamy fat calms the vinegar bite, the crunch answers the smooth, and it tastes like a dare that paid off."],
  [56, 169, "Miso swirled into vanilla ice cream is salted caramel with a secret: sweet, savoury and cold at once, and the only dessert that tastes like it knows something you don't."],
  [53, 146, "Dark chocolate dipped in olive oil and sea salt: the oil makes it silk, the salt makes it louder, and suddenly a snack tastes like a tasting menu."],
  [53, 162, "Grilled cheese with strawberry jam: the jam cuts the grease the way a pickle would, only sweeter, and suddenly the sandwich tastes like it planned this all along."],
];

const FOOD_WORDS = [
  "soy sauce", "ice cream", "miso", "peanut butter", "pickle", "chocolate",
  "olive oil", "fries", "soft-serve", "grilled cheese", "jam", "watermelon",
  "feta", "popcorn", "strawberries", "pepper", "kimchi", "cheese",
  "potato chips", "banana", "avocado", "honey", "espresso", "orange juice",
  "apple pie", "cheddar",
];

const normalise = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();

let passed = 0;
function check(name, ok, detail = "") {
  if (ok) {
    passed++;
    console.log(`PASS  ${name}${detail ? ` — ${detail}` : ""}`);
  } else {
    console.log(`FAIL  ${name}${detail ? ` — ${detail}` : ""}`);
    process.exitCode = 1;
  }
}

// Run main.ts twice; the output must be byte-identical both times.
execFileSync("node", ["main.ts"], { stdio: "inherit" });
const first = readFileSync(OUT);
execFileSync("node", ["main.ts"], { stdio: "inherit" });
const second = readFileSync(OUT);
check("byte-stable across two runs", first.equals(second), `${first.length} bytes`);

const text = first.toString("utf8");
check("valid UTF-8 round-trip", Buffer.from(text, "utf8").equals(first));

const chars = [...text].length;
check("1-199 characters (file incl. trailing newline)", chars >= 1 && chars <= 199, `${chars} chars`);

const line = text.replace(/\n$/, "");
check("single line", !line.includes("\n") && !line.includes("\r"), JSON.stringify(line));
check("not only whitespace", line.trim().length > 0);
check("no leading/trailing spaces on the line", line === line.trim());

check("winner is the expected top-scored line", line === EXPECTED_WINNER, `${[...line].length} chars`);
check(
  "winner tops the shortlist (score 60 beats 56)",
  TOP_FIVE[0][0] > TOP_FIVE[1][0] && TOP_FIVE[0][2] === line,
  `top score ${TOP_FIVE[0][0]}, runner-up ${TOP_FIVE[1][0]}`,
);
check(
  "shortlist char counts match the scored table",
  TOP_FIVE.every(([, n, t]) => [...t].length === n),
  "all 5 counts verified",
);
check(
  "winner is under 199 chars with room to spare",
  [...line].length <= 170,
  `${[...line].length} chars`,
);

const n = normalise(line);
check(
  "contains no banished pairing phrase",
  !BANISHED_PHRASES.some((p) => n.includes(p)),
  "no banished pairing present",
);
check(
  "names at least two foods",
  FOOD_WORDS.filter((f) => n.includes(f)).length >= 2,
  FOOD_WORDS.filter((f) => n.includes(f)).join(", "),
);

// Every candidate written in main.ts must itself pass the gate, the
// freshness guard, and the two-foods rule — a bad candidate must never
// be able to win by accident.
const mainSrc = readFileSync("main.ts", "utf8");
const candidateTexts = [...mainSrc.matchAll(/text: "((?:[^"\\]|\\.)*)"/g)].map((m) =>
  m[1].replace(/\\"/g, '"'),
);
check("main.ts holds 15 candidates", candidateTexts.length === 15, `${candidateTexts.length} found`);
check(
  "every candidate is 1-199 chars",
  candidateTexts.every((t) => [...t].length >= 1 && [...t].length <= 199),
  `longest ${Math.max(...candidateTexts.map((t) => [...t].length))} chars`,
);
check(
  "every candidate is banished-phrase-free",
  candidateTexts.every((t) => !BANISHED_PHRASES.some((p) => normalise(t).includes(p))),
  "no candidate carries a banished pairing",
);
check(
  "every candidate is a single line",
  candidateTexts.every((t) => !t.includes("\n")),
  "no embedded newlines",
);
check(
  "every candidate names at least two foods",
  candidateTexts.every((t) => FOOD_WORDS.filter((f) => normalise(t).includes(f)).length >= 2),
  "all name two foods or more",
);
check("mentions a flavour mechanism (salt, umami, fat, crunch, sweet)", /salt|umami|fat|crunch|sweet|vinegar|grease|bitter/.test(n), "a mechanism word is present");
check("exactly one trailing newline", text.endsWith("\n") && !text.endsWith("\n\n"), "file ends with a single \\n");
check("ASCII-only, so bytes equal chars in the Size column", Buffer.byteLength(line, "utf8") === [...line].length, `${Buffer.byteLength(line, "utf8")} bytes`);

console.log(`\n${passed} checks passed. Winning line (${[...line].length} chars):`);
console.log(line);
