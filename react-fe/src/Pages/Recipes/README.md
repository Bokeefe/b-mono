# Recipes page

What the garden and the cupboard can make together. Tick what is in the house
and the page lists the recipes you can cook right now, then the ones that are
exactly one ingredient short, then — under a separate heading — everything else
that uses what you ticked, the ones that eat your garden first and as themselves
before as a stand-in. Route: `/recipes`.

The pantry has **two** sections, not three: _From the garden_ (71 crops, derived)
and _Fridge & cupboard_ (38 hand-authored items). The old third section,
_Extras_, held butter, the named cheeses, cans and condiments — but nobody files
butter separately from the fridge, so it was folded in and the seeds were
re-ordered into a reading order (protein, dairy, condiments, grains, cans,
indoor produce). Because "do I have a normal kitchen?" is one question with one
answer, that section also carries a **`tick all 38`** control — one press ticks
the whole fridge in, and it becomes `untick all`.

That browse list exists because the strict gate alone punishes a small pantry:
tick only `cabbage` and a gate-only page shrugs. With the browse list, one tick
still answers with cabbage recipes, and the promise ("cook it now" / one
ingredient away) stays exact because it is a different, clearly-marked list.

The garden half of the pantry is not maintained here: it is derived from the
Denver planting calendar's crop list
(`nest-server/src/planting-calendar/data/co-englewood.json`), so the page knows
about okra and tomatillos and salsify and nothing the calendar cannot grow.

## Where the recipes come from

All hand-authored, in `nest-server/src/recipes/recipes.catalog.ts`, in sections
named after the crop they serve (zucchini, tomatoes, kale, chard, cucumbers,
tofu, cabbage), then three imported sections:

- **Blue Zones** — twenty dishes adapted from the [Blue Zones recipe
  archive](https://www.bluezones.com/recipes/): ribollita, Tuscan beans, Greek
  lemon potatoes, falafel, sweet potato cakes and fifteen more.
- **Moosewood** — twenty from [The Moosewood Cookbook](https://www.moosewoodcooks.com/)
  (Mollie Katzen, 1977; revised 2000), the book this whole page is shaped like,
  because a garden in July and a 1970s vegetarian cookbook solve the same
  problem: Gypsy soup, Russian cabbage borscht, gingered carrot soup, black bean
  soup, hot and sour soup, gazpacho, onion soup, spinach-rice casserole,
  cauliflower-cheese pie, eggplant enchiladas, gado-gado, stuffed cabbage, baked
  beans, tostadas, potato salad, multi-bean salad, Italian antipasto,
  cauliflower Marranca, green tomato chutney and crepes. Each entry names its
  source in a comment above it — the book's page number wherever the index gave
  one (Gypsy soup 5, Gado-gado 104, Tostadas 144-45), and the substitution it
  needed where it did not.
- **Bon Appétit** — fifty-four from bonappetit.com, in three passes. The first
  twenty came from
  [bonappetit.com/recipes](https://www.bonappetit.com/recipes), read off each
  dish's own structured data (name, ingredient list, yield) rather than guessed
  at, then written as adaptations in the magazine's name for the dish: perfect
  pasta primavera, creamy pumpkin pasta, orecchiette with fresh corn alfredo,
  pasta with fresh tomato sauce and pasta alla Norma, BA's best mashed potatoes,
  spiced brown butter tomatoes, quick-pickled red onions, frico'ed Brussels
  sprouts, tiny tomato galettes, cheddar biscuits, pumpkin enchiladas with black
  beans, toasted orzo chicken soup, chicken pozole verde, watermelon som tam,
  chili crisp chicken, spicy chicken lettuce wraps, green goddess harvest salad,
  sheet-pan chicken souvlaki and pumpkin chili — then, in a second pass over the
  same harvest, spaghetti with pomodoro sauce, spaghetti with kale and garlic,
  creamy lemon zucchini pasta, spicy ranch chicken, grilled chicken thighs with
  pearl couscous, make-ahead mashed potatoes, whole lemon bars and pumpkin
  cheesecake muffins. The source page is in the comment above each entry,
  alongside the swap it needed. The list page links **119** recipe pages; all of
  them were fetched, and the twenty-eight above are the ones that fit — the other
  91 mostly name something the pantry deliberately cannot say (anchovy, pancetta,
  yeast, chocolate, shellfish, lamb, sausage) or are pure bread and dessert. Two
  were considered and turned down on the merits rather than for an ingredient:
  Alton Brown's brined turkey (the pantry's `turkey` is ground or leftover, not a
  16-lb bird) and lasagna soup (sausage, ricotta).
- **Bon Appétit, by the glut** — twenty-six more, from the site's **search** page
  rather than its index: one query per crop that arrives in a heap — bok choy,
  tomatoes, cabbage, cucumbers, green beans, spinach, zucchini, squash,
  radishes — because "what do I do with all this" is the question the search
  actually answers. Nine searches, **101** recipe pages fetched and read the same
  way (`@type: Recipe`), twenty-six written: bok choy with soy butter, baby bok
  choy with sweet potato and ginger, Provençal bok choy; tomato salad with basil
  vinaigrette, fancy tomato salad, gingery tomato bruschetta; miracle cabbage
  stir-fry, braised savoy cabbage, cabbage wedges with bacon and honey; spicy
  lightly pickled cucumbers, cucumber ribbons with mustard and dill; garlicky
  green beans, dry stir-fried green beans, green beans with peanut sauce;
  buttered spinach with vinegar, spinach gnocchi, spinach dip with sizzled mint;
  zucchini butter, pasta with no-cook zucchini sauce, zucchini risotto; yellow
  squash casserole, twice-roasted squash with honey and chile, butternut squash
  coffee cake; radish salad with parmesan and basil, radishes with herbed salt,
  radish raita. Most of a search page is a glut recipe in name only — pork, fish,
  pancetta, mushrooms, artichokes, an oyster sauce that is nobody's cupboard — and
  the three crops that repeat what the catalogue already had (a garlic-and-ginger
  bok choy stir-fry, most of the cucumber salads) were left alone rather than
  duplicated.

The rule for admitting a recipe from anywhere is the same, and it is the pantry
that decides: **the main ingredient has to be something a cook can already
tick**, and the dish has to be cookable with what the catalogue can say. Blue
Zones' own flavourings that we do not stock (sumac, dried chiles, tahini, coconut
milk, grape syrup) are dropped or stood in for by something that is — grape syrup
becomes honey, coconut milk becomes milk, pineapple and mushrooms come out of the
cauliflower fried rice. Moosewood gets the same treatment, at scale: mushrooms,
sour cream, yogurt, tahini, bulgur, walnuts, almonds, molasses and cornmeal are
simply not on the pantry list, so honey stands in for the molasses, peanuts for
the almonds, vinegar where the book pours sherry, the sour cream is either
dropped or a swirl of milk, and the tabouli is left out entirely because the
cupboard has no bulgur and `couscous-salad` already covers it. Bon Appétit costs
the same toll: yogurt becomes mayonnaise (chili crisp chicken, green goddess),
cream becomes milk (primavera, pumpkin pasta), hominy becomes corn (pozole), lime
is lemon (som tam, pozole), fish sauce is soy (som tam, lettuce wraps), turkey
stands in for ground beef (pumpkin chili), Old Bay is just the spices already in
the cupboard, and the anchovy, pancetta, olive, mussel, salmon, yeast and
chocolate pages on that site were left where they are. The glut pass pays the same
toll in the same currency: ricotta becomes cream cheese (spinach gnocchi), yogurt
becomes mayonnaise again (spinach dip, radish raita), sour cream becomes milk
(squash casserole), almond butter becomes peanut butter and the almonds become
peanuts (green beans), miso and oyster sauce become soy (the two bok choy dishes),
bacon is turkey bacon and maple is honey (cabbage wedges, twice-roasted squash),
lime is lemon, pita is bread, and the olives on the Provençal bok choy are left
off the dish and said so in the comment. Each entry carries its source page in a
comment above it. None of the imports introduced a new checkbox: a recipe may only
name ids the pantry already has, which the catalogue spec enforces — the last four
imports added 94 recipes and 0 ingredients, and the pantry is still 109 ids.

Names and page numbers were checked against the Internet Archive's full-text
index of both editions before anything was written, which is why the titles are
the book's own (`Gypsy soup`, `Gado-gado`, `Cauliflower Marranca`) rather than
invented, and why the dishes that lean on things the pantry cannot name
(mushroom moussaka, tabouli, the walnut pâté) are absent rather than approximated
into something the book never printed. The Bon Appétit titles come from the
recipe pages themselves — each one was fetched and its `Recipe` structured data
read, so `Frico'ed Brussels sprouts` and `Watermelon som tam` are spelled the way
the magazine spells them, not the way we would have guessed. Where the glut pass
swapped the star ingredient (miso butter, maple-bacon wedges) the title says what
is actually in the pan — `Grilled bok choy with soy butter`, `Cabbage wedges with
bacon and honey` — rather than advertising something the pantry cannot cook.

## Data flow

```
recipes.ingredients.ts  (71 garden crops ← planting-calendar dataset, + 38 groceries)
        │                       recipes.catalog.ts  (182 hand-written recipes)
        ▼                                     │
   GET /api/recipes[?have=tomatoes,eggs,…] ────┴──▶ payload
        │                                        { schemaVersion, groups, ingredients,
        │                                          families, staples, have,
        │                                          matches, featured, counts }
        ▼
react-fe page (this folder) —— renders `matches` + `featured`, phrases the wording
```

**All the matching is in `nest-server/src/recipes/recipes.match.ts`.** The page
sends ids and prints what comes back; it never re-ranks, never re-scores, and
never decides on its own whether something is one ingredient away. That is
deliberate: two implementations of "one away" would drift and the page would
quietly lie.

`scoreRecipe` counts how many _required_ ingredients are covered, letting a
ticked id satisfy a requirement by three routes — same id, a declared family
(`cheese` for cheddar/mozzarella/parmesan/feta/cream cheese, `onion-family` for
shallots and leeks, …) or an alias (`corn` for sweet corn, `butter` for the
butter family) — and treats `salt`, `black pepper`, `cooking oil` and `water` as
always present, which they are in every kitchen. `isReachable` is the gate: a
recipe is promised only when it needs nothing more, or exactly one more thing —
and that one-thing promise has to be anchored in something exact, because turn
on only `radishes` and "roasted root vegetables" (radishes for carrots _and_
potatoes, plus onions) is not one ingredient away, it is a different dish.
`selectRecipes` then cuts the one ranking into two lists — `matches` (the rest of
that promise) and `featured` (everything else that uses a ticked ingredient,
garden-first, stand-ins last, then fewest-missing, capped at 12) — plus the
counts the page words.

## Ordering: the garden comes first

Everything you tick in _From the garden_ is something you have **in quantity** —
a glut is the problem this page exists to solve — so the ranking prefers recipes
that eat it, and every card that does says which crops earned it
(`from the garden — Bok Choy`):

| List       | Order                                                                                                                     |
| ---------- | ------------------------------------------------------------------------------------------------------------------------- |
| `matches`  | `cookable` → garden crops → garden crops used as themselves → fewest stand-ins → `score` → `fromPantry` → minutes → title |
| `featured` | garden crops → garden crops used as themselves → fewest stand-ins → fewest missing → `fromPantry` → minutes → title       |

`cookable` still outranks everything in `matches`: a card badged `cook it now`
must never sit below one that says `needs 2 things`. In the browse list garden
use leads _even over closeness_, because "the bok choy you just ticked, plus
garlic and ginger" beats "shelf-stable, two bits short" when the bok choy is
what is piling up: tick everything in _Fridge & cupboard_ plus `bok choy` and the
browse list opens with the two bok choy cards that are a couple of things short,
`Baby bok choy with sweet potato and ginger` then `Bok choy with garlic`, before
any cupboard-only card. Tick `garlic` and `ginger` too and both move into the
promise list on the next fetch.

The signal is `RecipeMatch.garden`: the **picked** garden ingredients a recipe
requires, resolved through family swaps (a ticked `swiss chard` counts for a
recipe that asked for `kale`) and derived from each ingredient's own `group`, so
no crop is hard-coded in the view. `garden` rides along in the payload and the
page only turns those ids into labels. `RecipeMatch.exactGarden` is the same list
with the stand-ins taken out, and it is what keeps a substitution in its place.

## Ordering: as themselves before as a stand-in

Families are deliberately generous — `root-veg` lets radishes stand in for
potatoes — and every swap is announced on the card (`⇄ Potatoes — using Radishes
for potatoes`). Generosity is not permission to lead, though: with only
`radishes` ticked, "roasted root vegetables" would be radishes standing in for
carrots _and_ potatoes, plus an onion you do not have, while the radish salad is
right there. Two rules keep the substitution where it belongs:

- **The gate.** A one-away promise has to be anchored in at least one exact
  ingredient (see `isReachable`), so a dish that is nothing but stand-ins plus a
  missing item browses instead of promising. Cookable recipes are unaffected: if
  every requirement is covered you can cook it, and the card says which swaps it
  made.
- **The order.** Both lists read `garden` first, then `exactGarden`, then the
  fewest stand-ins (`byUse` in `recipes.match.ts`). More of your crops still
  wins; inside that, the crop as itself wins.

So with only `radishes` ticked nothing is promised, and the browse list opens
`Radish salad with parmesan and basil`, `Radish raita`, `Radishes with herbed
salt` — the three dishes that want radishes — before the trays that would be
radishes standing in for potatoes. Tick `potatoes` as well and the tray is
anchored (`missing=[onions]`, potatoes exact, radishes for carrots), so `Roasted
root vegetables` is a promise again. That is the line the rule draws: a stand-in
is cover, not a shortcut.

## Files

| File                    | Role                                                                                                                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Recipes.component.tsx` | the page: pantry panel (two grouped checkbox lists, search, clear, per-group `tick all`), the promise list, the browse list, `RecipeCard`                                                                                                                    |
| `recipes.utils.ts`      | pure helpers — `fold`, `filterIngredients`, `parseSelection`/`serializeSelection`, `toggleId`, `allTicked`/`tickAll`/`bulkLabel`, `groupProgress`, `pantryState`, `swapNote`, `missingNote`, `summaryLine`, `featuredLine`, `formatList`, `HAVE_STORAGE_KEY` |
| `Recipes.scss`          | all styling, every selector `rc-`-prefixed and scoped under `.recipes`                                                                                                                                                                                       |

Shared types live in `services/recipes.types.ts` (a mirror of the backend's
`recipes.types.ts`); the API call is `apiService.getRecipes(have)`, which
appends `?have=` only when the list is non-empty.

## Behaviour worth knowing

- **One request per selection, debounced 150 ms.** Ticking is instant, the fetch
  is not: without the beat, five quick ticks fire five requests whose answers can
  land out of order.
- **The selection is the state; the payload is the truth.** `localStorage`
  (`antigogglin.recipes.have`, a comma-separated id list) remembers the ticked
  pantry because that is a standing fact about the house, not a per-visit choice.
  The prerenderer has no `window`, so `loadSelection` guards on
  `typeof window === "undefined"`.
- **Ids the catalogue no longer has are dropped** once the payload arrives, so a
  renamed crop cannot leave a phantom in the `n ticked of 109` count.
- **Nothing ticked means nothing listed.** The empty state says so; the API also
  returns zero matches for an empty `have`, so a stale payload cannot leak a card
  into the empty state while the next request is in flight.
- **The browse list never mixes with the promise.** Both lists come from one
  `rankRecipes` call, so a recipe is in exactly one of them; browse cards are
  muted (`rc-card--far`) and sit below a dashed rule under
  "more with what you ticked". Which list a card arrived in _is_ the verdict — the
  page never re-derives the gate, it just passes `browse` to `RecipeCard` — so
  the two cannot disagree. Ticking a missing ingredient pulls a recipe up into
  the promise list on the next fetch.
- **`tick all` acts on the section, not on the search.** The button is driven by
  `group.allAtOnce` from the API (only _Fridge & cupboard_ has it — a garden is
  checked crop by crop), always applies to every id in the group, and carries the
  real count in its label: searching "cheese" and pressing `tick all 38` still
  ticks 38, which is what the label promised. It flips to `untick all` once the
  whole group is ticked, and `tickAll` preserves the existing tick order so the
  storage line and the `?have=` query stay stable.
- **The page never orders the cards.** Both lists arrive ranked; the page only
  prints them. A card that eats a picked garden crop carries a
  `from the garden — Bok Choy` line so the order explains itself, and that line
  is built from ids (`RecipeMatch.garden`) rather than a comparison in the view.
  The one thing the card does _not_ repeat is the ranking rule: a radish standing
  in for potatoes still says `from the garden — Radishes`, and the `⇄` row says
  which crop it replaced.
- **A substitution is announced, not hidden, and never a shortcut.** `have !== id`
  rows render `⇄ Onions — using Shallots for onions`, so nobody wonders why a
  recipe wants an onion they never ticked — but the card also has to earn its
  place: native use of your crops orders above swapped use, and a dish that is
  only stand-ins does not get promised at all (both rules live in
  `recipes.match.ts`, not here).
- **"also nice" is optional.** `optional` ingredients are chips, ticked ones
  solid — they never affect whether a recipe is listed.
- **The page name is the route.** `/recipes` is registered in `App.tsx` and
  `seo/routes.ts` as a `shell` page (its content is fetched, so it prerenders
  the chrome only), and there is no Home/nav button for it on purpose.

## Checks

- Backend: `cd nest-server && npx jest src/recipes` — 33 tests. The catalogue spec
  pins the garden group to the planting-calendar dataset, checks every
  label/group/family/alias resolves, keeps the pantry to two groups with exactly
  one bulk-tickable, keeps staples un-tickable, gives every recipe unique ids and
  at least one step, refuses to ask for an ingredient a cook cannot tick,
  requires every household ingredient to appear in a recipe, and requires at
  least three recipes apiece for the crops that arrive in bulk (zucchini,
  tomatoes, kale, swiss chard, cucumbers, cabbage, tofu). The matcher spec covers
  `parseHave` (repeats, commas, blanks), `resolveHave` (ids, labels, aliases,
  near-miss spellings, pantry order), `scoreRecipe`/`rankRecipes` (families,
  non-families, cookable-before-one-away, garden-before-score, optional handling)
  and `selectRecipes` (no overlap between the lists, `counts.using`, the
  single-tick/cabbage case, garden-first-then-closest ordering, the 12-card cap),
  plus the garden signal itself: only picked crops count, a garden recipe outranks
  a nearer cupboard-only one, and the bok-choy case leads the browse list (now
  with the glut pass's baby bok choy / sweet potato card at the top, because it
  eats three ticked cupboard things to the older card's two). Two more pin the
  stand-in rules: `radishes` alone promises nothing and browses
  `Radish salad with parmesan and basil` first (with `exactGarden=[]` on the tray
  of radishes-for-potatoes, and that tray out of `matches`), and adding
  `potatoes` anchors it back into the promise list with one onion missing.
- Frontend: `npm run build` (tsc + vite + prerender). The pure helpers are
  checked by bundling `recipes.utils.ts` with
  `npx esbuild … --bundle --format=esm --platform=node`, then running an
  assertions script against the emitted JS — the app has no frontend test
  harness.
- The page itself was exercised by mounting the real client bundle in jsdom
  against the running API (`:4171`): 2 groups and 109 pantry chips render
  (71 garden + 38 fridge & cupboard), ticking `cabbage` alone gives
  `0 ready to cook · 2 one ingredient away — out of 182 recipes`
  (`Buttered cabbage`, `Charred cabbage`), then a browse section
  `12 of the 15 recipes that use your picks are further off than one ingredient`
  listing `Miracle cabbage stir-fry`, `Coleslaw`, `Chicken tacos`,
  `Stuffed cabbage`, `Hot and sour soup`, `Gado-gado`, `Braised savoy cabbage`,
  `Russian cabbage borscht`, `Cabbage wedges with bacon and honey`,
  `Chili crisp chicken`, `Ribollita` and `Watermelon som tam`; ticking
  `zucchini, tomatoes, kale, swiss-chard, cucumbers, tofu` gives
  `2 ready to cook · 5 one ingredient away` (`Kale chips` and `Crispy tofu` are
  literally single-ingredient) plus a browse section
  `12 of the 99 recipes that use your picks are further off than one ingredient`
  starting with `Ribollita` (three crops at once); a crop no recipe uses
  (`anise-hyssop`) says `nothing in 182 recipes uses any of that yet` and renders
  no browse section;
  and `tick all 38` on the fridge takes `0 of 38` → `38 of 38`, `0 ticked` →
  `38 ticked of 109`, flips the button to `untick all`, and the page answers
  `12 ready to cook · 50 one ingredient away — out of 182 recipes` with twelve
  `cook it now` cards (`Mac and cheese`, `Crepes`, `French toast`,
  `Whole lemon bars`, `Egg salad sandwich`, `Peanut butter & jelly`,
  `Grilled cheese`, `Crispy tofu`, `Onion soup`, `Turkey burgers`,
  `Quick-pickled red onions`, `Tofu scramble`);
  `untick all` returns the empty state with storage `""`. The stored line is 38
  ids in pantry order with no duplicates, and searching `cheese` (three chips
  showing) still says `tick all 38` and really ticks 38 — the control answers for
  the section, not for the filter. The `cabbage` and six-crop lines above were
  re-read from the API payload after the glut pass (182 recipes); the jsdom mount
  itself was done at 148 and none of the single-tick counts moved — the glut pass
  added no new `cook it now` card to the all-fridge answer, only more one-away
  ones.
- The garden ordering was checked the same way, and over the wire: with the whole
  fridge and cupboard ticked plus `bok choy`, the promise list opens with
  `Grilled bok choy with soy butter` (`garden=['bok-choy']`, nothing missing) —
  the glut card is the first thing a bok choy glut can actually cook, above
  `Mac and cheese` and the rest of the cupboard-only cards — while the browse list
  opens with `Baby bok choy with sweet potato and ginger`
  (`missing=[sweet-potatoes,ginger]`), then `Bok choy with garlic`
  (`missing=[garlic,ginger]`), then `Provençal bok choy`
  (`missing=[tomatoes,garlic,thyme]`), and only then the cupboard-only cards
  (`Cold peanut noodles` first). The card renders `from the garden — Bok Choy`.
  Adding `garlic` and `ginger` moves the older card to the very top of the
  promise list with nothing missing at all (`Bok choy with garlic` — the soy
  sauce came with the kitchen), and `Grilled bok choy with soy butter` follows
  it; with `bread, tomatoes, garlic` ticked, `Tomato toast` and
  `Blistered tomatoes on toast` (`garden=['tomatoes','garlic']`) lead, and
  `Zucchini and tomato skillet` sits above `Baked stuffed tomatoes` because it
  eats two crops instead of one.
- The stand-in ordering was checked the same way, against the same payload:
  `?have=radishes` promises nothing (`none of the 44 recipes that use your picks
is within one ingredient`) and the browse list opens `Radish salad with
parmesan and basil`, `Radish raita`, `Radishes with herbed salt` — all three
  with `exactGarden=['radishes']` — then `Sweet potato cakes` and `Roasted beet
salad` with `exactGarden=[]`; `Roasted root vegetables` (radishes for carrots
  _and_ potatoes, `missing=[onions]`) is no longer promised and sits below them.
  `?have=potatoes,radishes` puts the tray back at the top of the promise list,
  one onion away, with `garden=['potatoes']` and `exactGarden=['potatoes']` —
  adding a food you actually have is what anchors it.
- The glut recipes were verified over the wire one crop at a time, the way the
  page will be used: whole fridge and cupboard ticked, plus one crop. `bok choy`
  cooks `Grilled bok choy with soy butter` outright and browses the other two;
  `cabbage` cooks `Miracle cabbage stir-fry` and
  `Cabbage wedges with bacon and honey`; `spinach` cooks
  `Buttered spinach with vinegar` and `Spinach gnocchi`; `winter-squash` cooks
  both of its new cards. The rest land as `one away` because their second
  ingredient is a garden id too — garlic, dill, mint, basil, thyme — which is the
  model working rather than a gap: tick the herb row as well and they cross over.
  With the whole pantry ticked, all 182 recipes are cookable (182/182), so
  nothing in the catalogue is unwritten.
