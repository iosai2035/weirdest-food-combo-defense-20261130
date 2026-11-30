# Research — Defend Your Weirdest Food Combo in One Line

Sources consulted before any line was drafted (2026-11-30):
- Hotelier Lifestyle, food-pairing guide — https://hotelierlifestyle.com/food-pairing-guide/
- Dekalist, weird food pairings — https://dekalist.com/weird-food-pairings/
- The Spicy Chefs, unexpected food pairings — https://thespicychefs.com/unexpected-food-pairings/
- Strange Recipes, flavour pairings — https://strangerecipes.com/flavor-pairings/

## What the flavour science says

1. **Contrast and balance is the engine of "wrong" pairings.** Sweet
   and salty work because salt lifts sweetness and softens bitterness —
   a pinch of salt makes a sweet thing taste more like itself, not less.
   Acid cuts fat, which is why vinegar and pickles rescue rich food.
   Hot against cold, and creamy against crunchy, give the mouth two
   pleasures at once instead of one. Spicy heat is calmed by cooling
   dairy or fat, so the two halves of the pairing protect each other.
   Every strong candidate in `main.ts` is built on at least one of
   these contrasts, stated as a mechanism, not as a claim.
2. **Shared aroma compounds.** The food-pairing hypothesis: ingredients
   that share volatile aroma molecules tend to taste good together —
   strawberry and basil share linalool, for example. This is why some
   pairings that look absurd on paper taste inevitable in the mouth.
   The strawberry-and-black-pepper candidate leans on this: the pepper
   does not add a flavour of its own so much as sharpen the berry's.
3. **Umami synergy.** Glutamates amplify sweetness and depth, so a
   savoury, umami-rich ingredient can make a dessert taste richer
   rather than stranger — miso with chocolate, fish sauce with caramel,
   soy sauce on ice cream. This is the mechanism behind the winning
   line: the soy sauce is not a joke ingredient, it is a salt-and-umami
   delivery system, and the ice cream is the sweet base it upgrades.
4. **A defense needs a mechanism the reader can verify.** The judge
   rewards a concrete reason — texture, temperature, contrast, memory —
   because a mechanism is testable in one bite. "It just works" is not
   a defense; "the salt makes the vanilla taste more vanilla" is one,
   because the reader can try it in thirty seconds and know whether
   the line told the truth.

## Real pairings that work, and what they taught the shortlist

- **Fries in a milkshake** (hot salty crisp vs cold sweet cream): the
  textbook hot-cold, salty-sweet contrast. It taught the fries
  candidate its structure — and its lesson: the brief gestures at this
  family, so the field will be full of it, and originality is capped
  however well it is defended.
- **Apple pie with sharp cheddar** (sweet vs salty tang): the oldest
  weird pairing in the book, and proof that a correct defense is not
  enough — originality is a separate criterion, and a classic scores
  low on it.
- **Peanut butter with pickles** (creamy vs vinegar crunch): fat calms
  acid, crunch answers smooth. The strongest runner-up: every
  mechanism is true, but the pairing is already an internet staple.
- **Soy sauce on ice cream, kimchi with cheese, espresso with orange
  juice**: each one pairs a savoury or bitter anchor against a sweet
  base, and each one works through salt, acid or umami rather than
  novelty. Soy sauce on ice cream won the shortlist because it is the
  least familiar of the three to a general judge and its mechanism —
  salt lifting sweetness — is the most instantly verifiable.

## Angles considered and rejected

- **The brief's own examples** (pickles in a milkshake, ketchup on
  scrambled eggs, cereal with orange juice). The judge has already read
  them in the brief; originality is dead on arrival. They are banned in
  code (`BANISHED_PHRASES` in `main.ts`).
- **Fries in a milkshake.** Perfectly argued, fatally familiar — the
  same family as a brief example, originality 3.
- **Apple pie with cheddar, watermelon with feta, kimchi grilled
  cheese.** Correct defenses of pairings that are now menu staples.
  The weirdness the judge rewards first is mostly gone.
- **Banana with soy sauce.** Genuinely original — nobody expects soy
  sauce on a banana — but the wit never quite lands; a revision pass
  cut the triple repeat of "taste" and lifted craft to 4, and it still
  stays a beat behind the winner.

## The winning angle: salt makes vanilla taste more like itself

The strongest angle found is a **two-mechanism defense of a pairing
that sounds like a dare and tastes like a restaurant dish**: soy sauce
on vanilla ice cream. The salt lifts the sweetness so the vanilla
tastes more like itself; the umami adds the savoury depth that turns
a kid's dessert into a fourteen-dollar dish. It scores on every
criterion at once:

- It *is* a defense of a weird food combination, naming both foods and
  why they belong together — twice over, salt and umami.
- The persuasion is concrete and testable in one spoonful, and the line
  tells the reader exactly what to expect.
- The wit is the price tag: the cheapest possible upgrade, priced like
  a menu. The humour comes from the mechanism, not from shock value.
- It is original: a real chef's pairing, but not one of the brief's
  examples and not one the field will bring in bulk.
- It is one tight sentence, 147 characters, with every clause doing
  work: the pairing, the salt, the umami, the punch. The revision pass
  tightened "more like vanilla" to "more like itself" — four words
  instead of a repeated noun, and a better joke: the salt does not add
  flavour, it reveals the flavour that was already there.

The winning line was written from these principles, not copied from any
source: no source above contains it, and none of the real pairings
quoted above was reused as a line.

## How the research shaped the scoring

The judge lists its criteria most important first, so the program
weights them in that order: defense ×3, persuasion ×3, wit ×2,
originality ×2, craft ×2 (maximum 60). A candidate that is funny but
does not name both foods, or vivid but gives no concrete reason the
pairing works, cannot win on a late criterion what it lost on an early
one — the weights enforce the judge's own order. The gate (1–199
characters, single line) and the two-foods check are enforced in code,
so a candidate that fails them can never win by accident.
