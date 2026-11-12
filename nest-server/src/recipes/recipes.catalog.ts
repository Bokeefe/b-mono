import type { Recipe } from './recipes.types';

/**
 * The recipe catalogue.
 *
 * Rules this file lives by (all checked by `recipes.catalog.spec.ts`):
 *  - every id in `uses`/`optional` exists in the pantry
 *    (`recipes.ingredients.ts`) — a typo is a failing test, not a dead chip;
 *  - `uses` is only what the dish genuinely needs; a garnish goes in
 *    `optional`, and salt/pepper/oil/water are never listed at all;
 *  - amounts live in the steps. A recommendation app does not need a shopping
 *    list, and "2 tbsp" in a chip crowds the one thing the card is saying.
 *
 * The garden group is the planting calendar, so a recipe may call for anything
 * on that list — the vegetables, and the herbs that earn a checkbox (dill,
 * basil, mint). The herbs held out of the pantry (`GARDEN_EXCLUDED`: rosemary,
 * tarragon, turmeric…) only season a dish, so they live in `seasonings` and are
 * never matched.
 */
export const RECIPES: Recipe[] = [
  {
    id: 'peanut-butter-and-jelly',
    title: 'Peanut butter & jelly',
    blurb: 'The three-item classic. Nothing else in this file is this easy.',
    tags: ['breakfast', 'lunch', 'snack'],
    minutes: 5,
    servings: '1 sandwich',
    uses: ['bread', 'peanut-butter', 'jelly'],
    optional: ['butter'],
    steps: [
      'Toast the bread if you like it that way.',
      'Peanut butter on one slice, jelly on the other — both on the same slice and it slides apart.',
      'Press together and cut on the diagonal.',
    ],
  },
  {
    id: 'grilled-cheese',
    title: 'Grilled cheese',
    blurb: 'Buttered on the outside, cheese in the middle, low and slow.',
    tags: ['lunch', 'snack'],
    minutes: 12,
    servings: '1 sandwich',
    uses: ['bread', 'cheese'],
    optional: ['butter', 'tomatoes', 'turkey-bacon'],
    steps: [
      'Butter the outsides of both slices.',
      'Cheese in the middle (bacon or tomato slices too, if you have them).',
      'Medium-low pan, 3–4 minutes a side, until the bread is deep gold and the cheese has given up.',
    ],
  },
  {
    id: 'veggie-scramble',
    title: 'Veggie scramble',
    blurb: 'Whatever peppers and onions are in the drawer, folded into eggs.',
    tags: ['breakfast'],
    minutes: 12,
    servings: '1–2 people',
    uses: ['eggs', 'bell-peppers', 'onions'],
    optional: ['spinach', 'cheese', 'tomatoes'],
    steps: [
      'Soften the peppers and onions in oil for 4–5 minutes.',
      'Add the eggs, beaten with a pinch of salt, and stir slowly.',
      'Pull the pan off the heat while the eggs still look slightly wet, then fold in cheese or spinach.',
    ],
  },
  {
    id: 'breakfast-hash',
    title: 'Breakfast hash',
    blurb: 'Crispy potatoes, peppers and onions, eggs on top.',
    tags: ['breakfast'],
    minutes: 30,
    servings: '2 people',
    uses: ['potatoes', 'onions', 'bell-peppers', 'eggs'],
    optional: ['turkey-bacon', 'cheese'],
    seasonings: ['smoked paprika'],
    steps: [
      'Dice the potatoes small and fry them in a wide pan with a lid on, 12–15 minutes, stirring twice.',
      'Add onion and peppers; cook until everything has brown edges.',
      'Crisp the bacon, if using, and fry the eggs to put on top.',
    ],
  },
  {
    id: 'shakshuka',
    title: 'Shakshuka',
    blurb:
      'Eggs poached in tomato and peppers. Bread is optional in name only.',
    tags: ['breakfast', 'dinner'],
    minutes: 30,
    servings: '2–3 people',
    uses: ['eggs', 'tomato-sauce', 'bell-peppers', 'onions', 'garlic'],
    optional: ['feta', 'parsley', 'bread'],
    seasonings: ['cumin', 'smoked paprika', 'chili flakes'],
    steps: [
      'Cook onion and peppers in oil until soft, then the garlic for a minute.',
      'Add tomato sauce and the spices; simmer 10 minutes until it thickens.',
      'Make wells, crack in the eggs, cover, and cook 6–8 minutes until the whites set.',
      'Crumble feta and parsley over the top and take the pan to the table.',
    ],
  },
  {
    id: 'potato-frittata',
    title: 'Potato frittata',
    blurb: 'A pan of eggs and potatoes that eats well cold the next day.',
    tags: ['breakfast', 'lunch'],
    minutes: 40,
    servings: '4 people',
    uses: ['eggs', 'potatoes', 'onions', 'cheese'],
    optional: ['spinach', 'parsley'],
    steps: [
      'Boil the potatoes until just tender, then slice them thick.',
      'Soften onions in an oven-safe pan, add the potatoes and let them colour.',
      'Pour over 8 beaten eggs, scatter cheese, and bake at 375°F for 15–18 minutes until just set.',
    ],
  },
  {
    id: 'french-toast',
    title: 'French toast',
    blurb: 'Stale bread is the whole point.',
    tags: ['breakfast'],
    minutes: 15,
    servings: '2 people',
    uses: ['bread', 'eggs', 'milk'],
    optional: ['butter', 'honey', 'jelly'],
    seasonings: ['cinnamon', 'vanilla'],
    steps: [
      'Beat eggs with a splash of milk, cinnamon and a little sugar.',
      'Soak each slice a few seconds a side — heavy, but not falling apart.',
      'Fry in butter until both sides are browned; serve with honey or jelly.',
    ],
  },
  {
    id: 'egg-salad-sandwich',
    title: 'Egg salad sandwich',
    blurb: 'The celery is what makes it taste like a deli.',
    tags: ['lunch'],
    minutes: 20,
    servings: '2 sandwiches',
    uses: ['eggs', 'bread', 'mayonnaise'],
    optional: ['celery', 'mustard', 'chives', 'onions'],
    steps: [
      'Boil the eggs 9 minutes, cool them in cold water, then peel and chop.',
      'Fold in mayonnaise, a little mustard, chopped celery, salt and pepper.',
      'Pile onto bread and press gently.',
    ],
  },
  {
    id: 'turkey-sandwich',
    title: 'Turkey sandwich',
    blurb: 'Deli turkey, cheese, lettuce, tomato — the lunch that never fails.',
    tags: ['lunch'],
    minutes: 6,
    servings: '1 sandwich',
    uses: ['deli-turkey', 'bread', 'cheese', 'lettuce', 'tomatoes'],
    optional: ['mayonnaise', 'mustard', 'onions'],
    seasonings: ['black pepper'],
    steps: [
      'Spread mayo (and mustard, if you like) on both slices.',
      'Layer turkey, cheese, tomato and lettuce, seasoning the tomato as you go.',
      'Close it, press it flat for a moment, cut in half.',
    ],
  },
  {
    id: 'blt',
    title: 'Bacon, lettuce & tomato',
    blurb: 'Turkey bacon works here exactly like bacon — crisp it properly.',
    tags: ['lunch'],
    minutes: 15,
    servings: '1 sandwich',
    uses: ['turkey-bacon', 'bread', 'lettuce', 'tomatoes'],
    optional: ['mayonnaise'],
    steps: [
      'Cook the bacon until it is genuinely crisp, then drain it on paper.',
      'Toast the bread and spread mayonnaise on both slices.',
      'Bacon, then tomato with salt and pepper, then lettuce, then close it fast.',
    ],
  },
  {
    id: 'turkey-club',
    title: 'Turkey club',
    blurb: 'A BLT that also has turkey. Three layers is not showing off.',
    tags: ['lunch'],
    minutes: 15,
    servings: '1 sandwich',
    uses: [
      'deli-turkey',
      'turkey-bacon',
      'bread',
      'lettuce',
      'tomatoes',
      'mayonnaise',
    ],
    optional: ['cheese', 'onions'],
    steps: [
      'Crisp the bacon; toast three slices of bread.',
      'Mayo on every slice, then turkey and cheese, bacon and tomato, lettuce.',
      'Stack, spear with two toothpicks, cut into quarters.',
    ],
  },
  {
    id: 'chicken-salad-sandwich',
    title: 'Chicken salad sandwich',
    blurb: 'Roast chicken and celery, bound with mayonnaise.',
    tags: ['lunch'],
    minutes: 15,
    servings: '2 sandwiches',
    uses: ['chicken', 'bread', 'mayonnaise', 'celery'],
    optional: ['onions', 'mustard', 'parsley'],
    steps: [
      'Chop cooked chicken small — leftovers from a roast are ideal.',
      'Mix with mayonnaise, diced celery, a little mustard and plenty of pepper.',
      'Pile onto bread, with lettuce if you have it.',
    ],
  },
  {
    id: 'tomato-toast',
    title: 'Tomato toast',
    blurb: 'The best use of a ripe tomato that does not involve a stove.',
    tags: ['breakfast', 'snack'],
    minutes: 8,
    servings: '1 person',
    uses: ['bread', 'tomatoes', 'garlic'],
    optional: ['basil', 'parmesan', 'butter'],
    seasonings: ['flaky salt', 'olive oil'],
    steps: [
      'Toast the bread and rub a cut clove of garlic over the hot surface.',
      'Grate or crush tomato on top until the bread is soaked.',
      'Salt, oil, then basil or parmesan.',
    ],
  },
  {
    id: 'cucumber-toast',
    title: 'Cucumber toast',
    blurb: 'Cream cheese, cucumber, dill. Five minutes and a knife.',
    tags: ['snack', 'lunch'],
    minutes: 6,
    servings: '1 person',
    uses: ['bread', 'cucumbers', 'cream-cheese'],
    optional: ['dill', 'chives'],
    steps: [
      'Spread cream cheese thickly on toasted bread.',
      'Shingle thin cucumber slices on top.',
      'Salt, pepper, dill.',
    ],
  },
  {
    id: 'chicken-tacos',
    title: 'Chicken tacos',
    blurb: 'Shredded chicken, crunchy cabbage, as much cilantro as you like.',
    tags: ['dinner'],
    minutes: 25,
    servings: '3–4 people',
    uses: ['tortillas', 'chicken', 'cabbage', 'cilantro-coriander'],
    optional: ['avocado', 'jalapeno-peppers', 'cheese', 'onions', 'lemon'],
    seasonings: ['cumin', 'chili powder'],
    steps: [
      'Season the chicken with cumin and chili and cook it in a hot pan; rest, then shred.',
      'Shred the cabbage finely and toss it with lime juice and salt — it should stay crunchy.',
      'Warm the tortillas in a dry pan and build: chicken, cabbage, cilantro, then whatever else is on the counter.',
    ],
  },
  {
    id: 'pasta-with-tomato-sauce',
    title: 'Pasta with tomato sauce',
    blurb: 'The one to cook when the answer has to be immediate.',
    tags: ['dinner'],
    minutes: 25,
    servings: '2 people',
    uses: ['pasta', 'tomato-sauce', 'garlic', 'onions'],
    optional: ['basil', 'parmesan', 'butter', 'sun-dried-tomatoes'],
    seasonings: ['chili flakes'],
    steps: [
      'Soften onion in oil, then add garlic and chili and cook a minute.',
      'Add the tomato sauce and simmer while the pasta boils.',
      'Drain the pasta, keeping a cup of the water; toss pasta and sauce together with a splash of that water until it clings.',
    ],
  },
  {
    id: 'turkey-bolognese',
    title: 'Turkey bolognese',
    blurb: 'Ground turkey, a long simmer, and pasta. Sunday, on a Tuesday.',
    tags: ['dinner'],
    minutes: 45,
    servings: '4 people',
    uses: ['turkey', 'tomato-sauce', 'onions', 'garlic', 'pasta'],
    optional: ['parmesan', 'milk', 'basil', 'sun-dried-tomatoes'],
    seasonings: ['bay leaf', 'oregano'],
    steps: [
      'Brown the turkey hard in a wide pan — do not stir it much until it has colour.',
      'Add onion and garlic, cook until soft, then the tomato sauce and a splash of milk.',
      'Simmer at least 25 minutes, until the fat separates at the edges, and season.',
      'Toss with pasta and finish with parmesan.',
    ],
  },
  {
    id: 'mac-and-cheese',
    title: 'Mac and cheese',
    blurb: 'A roux, milk, cheese, pasta. Worth the extra pan.',
    tags: ['dinner'],
    minutes: 30,
    servings: '3–4 people',
    uses: ['pasta', 'cheese', 'milk', 'butter'],
    optional: ['mustard', 'bread', 'flour', 'cheddar'],
    seasonings: ['nutmeg', 'black pepper'],
    steps: [
      'Boil the pasta a minute short of the box time.',
      'Melt butter, whisk in an equal amount of flour, then the milk slowly until it thickens.',
      'Off the heat, stir in cheese and a spoon of mustard until it is glossy.',
      'Fold in the pasta; breadcrumbs on top if you are baking it.',
    ],
  },
  {
    id: 'pesto-pasta',
    title: 'Pesto pasta',
    blurb: 'Peanuts stand in for pine nuts and nobody has ever complained.',
    tags: ['dinner'],
    minutes: 20,
    servings: '2–3 people',
    uses: ['pasta', 'basil', 'garlic', 'parmesan', 'peanuts'],
    optional: ['lemon', 'butter'],
    seasonings: ['olive oil'],
    steps: [
      'Blitz basil, garlic, parmesan and peanuts with enough oil to make a loose paste.',
      'Cook the pasta; save a cup of the water before draining.',
      'Stir the pesto into the hot pasta off the heat, loosening with pasta water.',
      'Lemon juice at the end keeps the basil green and the flavour sharp.',
    ],
  },
  {
    id: 'garlic-butter-noodles',
    title: 'Garlic butter noodles',
    blurb: 'Fifteen minutes, five ingredients, no complaints.',
    tags: ['dinner', 'side'],
    minutes: 15,
    servings: '2 people',
    uses: ['pasta', 'garlic', 'butter'],
    optional: ['parsley', 'parmesan', 'lemon'],
    seasonings: ['chili flakes', 'black pepper'],
    steps: [
      'Cook the pasta in well-salted water.',
      'Melt butter with sliced garlic over low heat — it should go soft and sweet, not brown.',
      'Toss with the drained pasta, a spoon of pasta water, parsley and pepper.',
    ],
  },
  {
    id: 'peanut-noodles',
    title: 'Cold peanut noodles',
    blurb: 'Peanut butter, soy and vinegar make a sauce from nothing.',
    tags: ['dinner', 'lunch'],
    minutes: 20,
    servings: '2–3 people',
    uses: [
      'pasta',
      'peanut-butter',
      'soy-sauce',
      'garlic',
      'cucumbers',
      'vinegar',
    ],
    optional: ['honey', 'lemon', 'cilantro-coriander', 'shallots'],
    seasonings: ['chili oil', 'sesame seeds'],
    steps: [
      'Whisk peanut butter with soy sauce, vinegar, grated garlic and a little honey or water until pourable.',
      'Cook the pasta, rinse it cold and drain it well.',
      'Toss noodles, sauce and thin-sliced cucumber; cilantro on top.',
    ],
  },
  {
    id: 'chicken-fried-rice',
    title: 'Chicken fried rice',
    blurb: 'Cold rice, a hot pan, and eggs stirred through at the end.',
    tags: ['dinner', 'lunch'],
    minutes: 20,
    servings: '2–3 people',
    uses: ['rice', 'eggs', 'peas', 'carrots', 'soy-sauce', 'garlic'],
    optional: ['chicken', 'ginger', 'onions', 'chives'],
    seasonings: ['sesame oil', 'white pepper'],
    steps: [
      'Day-old rice is the whole trick; if it is fresh, spread it on a tray and let it steam off.',
      'Fry chicken (or not) and the vegetables in a very hot pan, then the garlic and ginger.',
      'Push it aside, scramble the eggs in the space, then fold in the rice.',
      'Soy sauce around the edge of the pan, not into the middle, so it sizzles and seasons.',
    ],
  },
  {
    id: 'wild-rice-pilaf',
    title: 'Wild rice pilaf',
    blurb: 'Onion, celery and stock. A side that behaves like a main.',
    tags: ['side', 'dinner'],
    minutes: 55,
    servings: '4 as a side',
    uses: ['wild-rice', 'onions', 'celery', 'carrots', 'broth'],
    optional: ['garlic', 'thyme', 'butter', 'parsley'],
    seasonings: ['bay leaf'],
    steps: [
      'Soften onion, celery and carrot in butter or oil until they smell sweet.',
      'Add the rice and stir a minute, then the broth and a bay leaf.',
      'Cover and simmer 40–45 minutes, until the grains have split open.',
      'Rest off the heat 10 minutes, then fluff with a fork and add herbs.',
    ],
  },
  {
    id: 'stuffed-peppers',
    title: 'Stuffed peppers',
    blurb: 'Rice and tomato sauce, baked in a pepper until the edges blister.',
    tags: ['dinner'],
    minutes: 60,
    servings: '4 people',
    uses: ['bell-peppers', 'rice', 'tomato-sauce', 'onions', 'cheese'],
    optional: ['turkey', 'garlic', 'parsley'],
    seasonings: ['smoked paprika', 'oregano'],
    steps: [
      'Halve the peppers and roast them cut-side up for 10 minutes while the oven is on.',
      'Cook rice and mix it with a little tomato sauce, browned turkey if using, onion and garlic.',
      'Fill the peppers, spoon sauce over, cover with cheese, and bake 25 minutes at 400°F.',
    ],
  },
  {
    id: 'rice-and-beans',
    title: 'Rice and beans',
    blurb: 'Cheap, complete, and better the second day.',
    tags: ['dinner'],
    minutes: 30,
    servings: '3–4 people',
    uses: ['rice', 'canned-beans', 'onions', 'garlic'],
    optional: ['cheese', 'tomatoes', 'cilantro-coriander', 'jalapeno-peppers'],
    seasonings: ['cumin', 'oregano', 'bay leaf'],
    steps: [
      'Cook onion and garlic slowly until soft, then add cumin and oregano.',
      'Add the beans with a little of their liquid; simmer and mash a few against the pan to thicken.',
      'Serve over rice with cheese or cilantro, and hot sauce if there is some.',
    ],
  },
  {
    id: 'chicken-rice-bowl',
    title: 'Chicken and broccoli bowl',
    blurb: 'Soy, garlic and ginger doing the work on a weeknight.',
    tags: ['dinner'],
    minutes: 30,
    servings: '2 people',
    uses: ['chicken', 'rice', 'broccoli', 'soy-sauce', 'garlic'],
    optional: ['ginger', 'honey', 'onions', 'chives'],
    seasonings: ['sesame oil'],
    steps: [
      'Cook the rice.',
      'Sear sliced chicken in a hot pan, remove it, then cook broccoli with a splash of water until bright.',
      'Return the chicken with garlic, ginger, soy and honey; toss until the sauce coats everything.',
      'Spoon over the rice.',
    ],
  },
  {
    id: 'roast-chicken-and-roots',
    title: 'Roast chicken with roots',
    blurb: 'One tray, an hour, and the potatoes cook in the fat.',
    tags: ['dinner'],
    minutes: 80,
    servings: '4 people',
    uses: ['chicken', 'potatoes', 'carrots', 'onions'],
    optional: ['thyme', 'garlic', 'lemon', 'parsnips', 'turnips'],
    seasonings: ['rosemary', 'black pepper', 'olive oil'],
    steps: [
      'Cut potatoes and carrots into similar-sized pieces and scatter them in a roasting tray with the onion wedges.',
      'Sit the chicken on top, rub it with oil and salt, and put lemon and herbs in the cavity if you have them.',
      'Roast at 425°F for 20 minutes, then 375°F for 40–50 more, until the thigh juices run clear.',
      'Rest the bird 10 minutes while the vegetables go back in to crisp.',
    ],
  },
  {
    id: 'lemon-garlic-chicken',
    title: 'Lemon garlic chicken',
    blurb: 'Pan-seared, then finished in a sharp pan sauce.',
    tags: ['dinner'],
    minutes: 40,
    servings: '3–4 people',
    uses: ['chicken', 'lemon', 'garlic'],
    optional: ['thyme', 'butter', 'parsley', 'broth'],
    seasonings: ['rosemary', 'black pepper', 'flour'],
    steps: [
      'Dry the chicken well, salt it, and sear it skin-side down in a hot pan without moving it.',
      'Turn, add garlic and herbs, and finish in a 400°F oven or covered on the stovetop.',
      'Lift the chicken out, deglaze the pan with lemon juice and a splash of broth, and swirl in butter.',
      'Spoon the sauce over and scatter parsley.',
    ],
  },
  {
    id: 'chicken-stir-fry',
    title: 'Chicken stir-fry',
    blurb: 'Everything cut the same size, everything cooked in four minutes.',
    tags: ['dinner'],
    minutes: 25,
    servings: '3 people',
    uses: [
      'chicken',
      'bell-peppers',
      'broccoli',
      'garlic',
      'ginger',
      'soy-sauce',
    ],
    optional: ['rice', 'onions', 'honey', 'chives'],
    seasonings: ['cornstarch', 'sesame oil'],
    steps: [
      'Slice the chicken thin and toss it with a spoon of soy sauce and a little cornstarch.',
      'Stir-fry the chicken in a very hot pan until just done, then remove it.',
      'Cook peppers and broccoli 2–3 minutes, add garlic and ginger, return the chicken.',
      'Splash in soy sauce and a little honey; serve over rice.',
    ],
  },
  {
    id: 'ratatouille',
    title: 'Ratatouille',
    blurb: 'Eggplant, zucchini, peppers and tomato, all cooked down together.',
    tags: ['dinner', 'side'],
    minutes: 55,
    servings: '4 people',
    uses: [
      'eggplants',
      'zucchini',
      'tomatoes',
      'bell-peppers',
      'onions',
      'garlic',
    ],
    optional: ['basil', 'thyme', 'parsley'],
    seasonings: ['bay leaf', 'olive oil'],
    steps: [
      'Cook the eggplant first, in plenty of oil, until it collapses — it drinks more than you expect.',
      'Soften onion and peppers, then add zucchini and garlic.',
      'Return the eggplant with the tomatoes and herbs, and simmer 25–30 minutes, uncovered, until jammy.',
      'It is better warm than hot, and best the next day.',
    ],
  },
  {
    id: 'eggplant-parmesan',
    title: 'Eggplant parmesan',
    blurb: 'Breaded slices, sauce, cheese. No meat needed.',
    tags: ['dinner'],
    minutes: 65,
    servings: '4 people',
    uses: ['eggplants', 'tomato-sauce', 'cheese', 'bread', 'basil'],
    optional: ['mozzarella', 'garlic', 'flour', 'eggs', 'parmesan'],
    seasonings: ['oregano'],
    steps: [
      'Salt the slices and let them sit 20 minutes, then pat them dry — this is what stops it being soggy.',
      'Bread them: flour, then egg, then fine breadcrumbs; shallow-fry until golden.',
      'Layer with tomato sauce, basil and cheese in a dish.',
      'Bake at 375°F for 25 minutes, then rest 10 before cutting.',
    ],
  },
  {
    id: 'turkey-chili',
    title: 'Turkey chili',
    blurb: 'Ground turkey, two kinds of beans, and enough cumin.',
    tags: ['dinner'],
    minutes: 50,
    servings: '4–6 people',
    uses: [
      'turkey',
      'canned-beans',
      'tomatoes',
      'onions',
      'bell-peppers',
      'garlic',
    ],
    optional: ['cheese', 'corn', 'jalapeno-peppers', 'avocado', 'rice'],
    seasonings: ['cumin', 'chili powder', 'smoked paprika'],
    steps: [
      'Brown the turkey in a heavy pot, breaking it up only after it has colour.',
      'Add onion and peppers, cook soft, then garlic and the spices — let them toast for 30 seconds.',
      'Add tomatoes, beans and a cup of water; simmer 30 minutes, partially covered.',
      'Taste for salt; serve with cheese, avocado or rice.',
    ],
  },
  {
    id: 'turkey-burgers',
    title: 'Turkey burgers',
    blurb: 'Breadcrumbs and egg keep them from turning into pucks.',
    tags: ['dinner'],
    minutes: 30,
    servings: '4 burgers',
    uses: ['turkey', 'bread', 'eggs', 'onions'],
    optional: ['cheese', 'lettuce', 'tomatoes', 'mayonnaise', 'mustard'],
    seasonings: ['black pepper', 'smoked paprika'],
    steps: [
      'Soak torn bread in a splash of milk, then squeeze it out and mix with the turkey, egg and grated onion.',
      'Season well and shape four patties with a dent in the middle so they stay flat.',
      'Cook in a hot pan 4–5 minutes a side; add cheese in the last minute.',
      'Toast the buns (or bread) in the same pan.',
    ],
  },
  {
    id: 'okra-and-tomatoes',
    title: 'Okra and tomatoes',
    blurb: 'Cook okra hot and whole and it stops being slimy.',
    tags: ['side', 'dinner'],
    minutes: 30,
    servings: '3 as a side',
    uses: ['okra', 'tomatoes', 'onions', 'garlic'],
    optional: ['corn', 'jalapeno-peppers', 'turkey-bacon'],
    seasonings: ['smoked paprika', 'cayenne'],
    steps: [
      'Dry the okra thoroughly and sear it whole in a hot pan until it blisters; remove it.',
      'Cook onion, garlic and the spices, then add chopped tomatoes and reduce for 10 minutes.',
      'Return the okra for the last 5 minutes only.',
    ],
  },
  {
    id: 'chicken-noodle-soup',
    title: 'Chicken noodle soup',
    blurb: 'Orzo instead of noodles, because that is what is in the cupboard.',
    tags: ['dinner', 'lunch'],
    minutes: 45,
    servings: '4 people',
    uses: ['chicken', 'orzo', 'carrots', 'celery', 'onions', 'broth'],
    optional: ['parsley', 'thyme', 'garlic', 'lemon'],
    seasonings: ['black pepper', 'bay leaf'],
    steps: [
      'Soften onion, carrot and celery in oil, 8–10 minutes, without browning them.',
      'Add broth, a bay leaf and the chicken; simmer 20 minutes, then shred the chicken.',
      'Add the orzo and cook in the soup until just tender — it thickens as it stands.',
      'Finish with lemon and parsley.',
    ],
  },
  {
    id: 'potato-leek-soup',
    title: 'Potato leek soup',
    blurb: 'Two vegetables, butter, and stock. Blend half of it.',
    tags: ['dinner', 'lunch'],
    minutes: 40,
    servings: '4 people',
    uses: ['potatoes', 'leeks', 'broth', 'milk'],
    optional: ['butter', 'chives', 'thyme'],
    seasonings: ['black pepper', 'nutmeg'],
    steps: [
      'Wash the leeks properly — slice them, then rinse in a bowl of water and lift them out.',
      'Sweat leeks in butter until soft but not coloured, 10 minutes.',
      'Add potatoes and broth; simmer 20 minutes until the potatoes fall apart.',
      'Blend half, stir the milk back in, and season heavily.',
    ],
  },
  {
    id: 'tomato-soup',
    title: 'Tomato soup',
    blurb:
      'Roasted tomatoes blended smooth. Grilled cheese is the correct side.',
    tags: ['dinner', 'lunch'],
    minutes: 45,
    servings: '4 people',
    uses: ['tomatoes', 'onions', 'garlic', 'broth'],
    optional: ['milk', 'basil', 'bread', 'butter'],
    seasonings: ['black pepper', 'sugar'],
    steps: [
      'Halve the tomatoes and roast them with onion and garlic at 425°F for 25 minutes — the char is the flavour.',
      'Tip everything into a pot with the broth, scraping the tray.',
      'Blend, then add a splash of milk or butter and a pinch of sugar if it tastes sharp.',
    ],
  },
  {
    id: 'minestrone',
    title: 'Minestrone',
    blurb:
      'Whatever is in the garden, plus beans and a handful of small pasta.',
    tags: ['dinner'],
    minutes: 45,
    servings: '4–6 people',
    uses: [
      'canned-beans',
      'pasta',
      'tomato-sauce',
      'carrots',
      'celery',
      'onions',
      'zucchini',
    ],
    optional: ['kale', 'parmesan', 'garlic', 'potatoes', 'beans'],
    seasonings: ['bay leaf', 'oregano', 'olive oil'],
    steps: [
      'Soften onion, carrot and celery in olive oil for 10 minutes.',
      'Add tomato sauce, beans and stock or water; simmer 15 minutes.',
      'Add zucchini and pasta and cook until the pasta is just done.',
      'Stir in greens at the end and finish with parmesan and oil.',
    ],
  },
  {
    id: 'winter-squash-soup',
    title: 'Winter squash soup',
    blurb: 'Roast the squash first and the soup tastes twice as sweet.',
    tags: ['dinner', 'lunch'],
    minutes: 55,
    servings: '4 people',
    uses: ['winter-squash', 'onions', 'broth'],
    optional: ['milk', 'butter', 'sage', 'pumpkins'],
    seasonings: ['nutmeg', 'black pepper'],
    steps: [
      'Roast halved squash cut-side down at 425°F for 35 minutes, until a knife goes in easily.',
      'Soften onion in butter, add the scooped squash and the broth.',
      'Simmer 10 minutes, blend, and loosen with milk.',
      'Nutmeg, salt, and fried sage if you have it.',
    ],
  },
  {
    id: 'pumpkin-soup',
    title: 'Pumpkin soup',
    blurb: 'For the pumpkins that are too small to carve.',
    tags: ['dinner', 'lunch'],
    minutes: 50,
    servings: '4 people',
    uses: ['pumpkins', 'onions', 'broth'],
    optional: ['milk', 'butter', 'sage', 'winter-squash'],
    seasonings: ['nutmeg', 'cinnamon'],
    steps: [
      'Peel and cube the pumpkin — a small one is much easier to handle.',
      'Soften onion, add pumpkin and broth, and simmer 25 minutes until it collapses.',
      'Blend until smooth, then add milk and plenty of salt.',
    ],
  },
  {
    id: 'cauliflower-mash',
    title: 'Cauliflower mash',
    blurb: 'Steamed, not boiled, and drained properly — otherwise it is soup.',
    tags: ['side'],
    minutes: 25,
    servings: '4 as a side',
    uses: ['cauliflower', 'milk', 'butter', 'garlic'],
    optional: ['parmesan', 'chives'],
    seasonings: ['black pepper', 'nutmeg'],
    steps: [
      'Steam cauliflower florets with the garlic until completely tender, 10–12 minutes.',
      'Drain and let them steam dry for 2 minutes — this matters more than anything else.',
      'Blend with butter and warm milk, then season hard.',
    ],
  },
  {
    id: 'roasted-broccoli',
    title: 'Roasted broccoli',
    blurb: 'Hot oven, dry florets, parmesan at the end. Twenty minutes.',
    tags: ['side'],
    minutes: 25,
    servings: '3 as a side',
    uses: ['broccoli', 'garlic', 'parmesan'],
    optional: ['lemon'],
    seasonings: ['olive oil', 'black pepper', 'chili flakes'],
    steps: [
      'Cut the florets flat on one side so they sit on the tray, and dry them.',
      'Toss with oil, sliced garlic and salt; roast at 425°F for 18–20 minutes.',
      'Grate parmesan over while hot and squeeze lemon on.',
    ],
  },
  {
    id: 'roasted-root-vegetables',
    title: 'Roasted root vegetables',
    blurb: 'The tray that goes under everything. Cut them the same size.',
    tags: ['side'],
    minutes: 45,
    servings: '4 as a side',
    uses: ['carrots', 'potatoes', 'onions'],
    optional: ['beets', 'parsnips', 'turnips', 'kohlrabi', 'thyme'],
    seasonings: ['rosemary', 'olive oil', 'black pepper'],
    steps: [
      'Cut everything into 1-inch pieces — beets separately, or they dye the rest.',
      'Toss with oil, salt and herbs and spread out in a single layer.',
      'Roast at 425°F for 35–40 minutes, turning once, until the edges are dark.',
    ],
  },
  {
    id: 'sauteed-greens',
    title: 'Garlicky greens',
    blurb: 'Any cooking green, a lot of garlic, four minutes.',
    tags: ['side'],
    minutes: 12,
    servings: '2–3 as a side',
    uses: ['kale', 'garlic', 'butter'],
    optional: ['lemon', 'parmesan'],
    seasonings: ['olive oil', 'salt', 'chili flakes'],
    steps: [
      'Strip the kale from the stems and tear it into pieces; wash but do not dry it.',
      'Melt butter with sliced garlic, then add the wet greens — the water steams them.',
      'Cover for 3 minutes, uncover, and cook until the liquid is gone.',
      'Lemon or parmesan at the end.',
    ],
  },
  {
    id: 'braised-collards',
    title: 'Braised collards',
    blurb: 'Bacon, vinegar, and twenty minutes longer than feels necessary.',
    tags: ['side'],
    minutes: 40,
    servings: '4 as a side',
    uses: ['collards', 'turkey-bacon', 'onions', 'vinegar'],
    optional: ['garlic', 'broth', 'turnips'],
    seasonings: ['black pepper', 'sugar'],
    steps: [
      'Crisp the bacon in a wide pot, then cook the onion in the fat.',
      'Add the collards in handfuls with a splash of water and let each handful wilt before adding the next.',
      'Cover and cook 25 minutes, then uncover and add vinegar and a pinch of sugar.',
    ],
  },
  {
    id: 'cucumber-dill-salad',
    title: 'Cucumber dill salad',
    blurb: 'Salt the cucumbers first and it will not go watery.',
    tags: ['side'],
    minutes: 15,
    servings: '3 as a side',
    uses: ['cucumbers', 'shallots', 'dill', 'vinegar'],
    optional: ['honey', 'sugar', 'cream-cheese'],
    seasonings: ['salt', 'black pepper'],
    steps: [
      'Slice the cucumbers thin, salt them, and leave 10 minutes; squeeze out the water.',
      'Thin-slice the shallot and rinse it in cold water to take the edge off.',
      'Toss everything with vinegar, a little honey and plenty of dill.',
    ],
  },
  {
    id: 'coleslaw',
    title: 'Coleslaw',
    blurb: 'Mayonnaise and vinegar, half and half. Better after an hour.',
    tags: ['side'],
    minutes: 15,
    servings: '4 as a side',
    uses: ['cabbage', 'carrots', 'mayonnaise', 'vinegar'],
    optional: ['sugar', 'shallots', 'celery'],
    seasonings: ['salt', 'black pepper'],
    steps: [
      'Shred cabbage as thin as you can and grate the carrot.',
      'Mix mayonnaise with vinegar, a pinch of sugar and plenty of salt and pepper.',
      'Toss and let it sit at least 20 minutes before serving.',
    ],
  },
  {
    id: 'caprese-salad',
    title: 'Caprese',
    blurb: 'Tomato and mozzarella, salted early, basil torn not cut.',
    tags: ['side', 'lunch'],
    minutes: 10,
    servings: '2–3 people',
    uses: ['tomatoes', 'mozzarella', 'basil'],
    optional: ['bread', 'vinegar'],
    seasonings: ['flaky salt', 'olive oil', 'black pepper'],
    steps: [
      'Slice the tomatoes thick and salt them on a plate; leave 10 minutes so they give up their juice.',
      'Layer with torn mozzarella and basil.',
      'Oil, pepper, and bread to mop the plate.',
    ],
  },
  {
    id: 'salsa-fresca',
    title: 'Salsa fresca',
    blurb: 'Chopped, not blended — the texture is the whole dish.',
    tags: ['snack', 'side'],
    minutes: 10,
    servings: '2 cups',
    uses: [
      'tomatoes',
      'onions',
      'jalapeno-peppers',
      'cilantro-coriander',
      'lemon',
    ],
    optional: ['garlic', 'tomatillos', 'tortillas'],
    seasonings: ['salt'],
    steps: [
      'Dice tomatoes, onion and jalapeño small and about the same size.',
      'Chop the cilantro and fold it in with lime juice and salt.',
      'Let it sit 10 minutes, then taste — it usually needs more salt and more lime.',
    ],
  },
  {
    id: 'guacamole',
    title: 'Guacamole',
    blurb: 'Avocado, lime, onion, chili. Salt more than you think.',
    tags: ['snack'],
    minutes: 10,
    servings: '4 people',
    uses: ['avocado', 'tomatoes', 'onions', 'jalapeno-peppers', 'lemon'],
    optional: ['cilantro-coriander', 'garlic', 'tortillas'],
    seasonings: ['salt'],
    steps: [
      'Mash the avocado with a fork — leave it lumpy.',
      'Fold in finely diced onion and chili, chopped tomato and plenty of lime juice.',
      'Salt until it tastes bright, then serve immediately.',
    ],
  },
  {
    id: 'hummus',
    title: 'Hummus',
    blurb: 'Chickpeas, garlic, lemon. Ice water makes it fluffy.',
    tags: ['snack', 'lunch'],
    minutes: 10,
    servings: '2 cups',
    uses: ['chickpeas', 'garlic', 'lemon'],
    optional: ['carrots', 'cucumbers', 'bread', 'parsley', 'tortillas'],
    seasonings: ['tahini', 'olive oil', 'cumin'],
    steps: [
      'Blitz chickpeas (drained, rinsed) with garlic, lemon juice and a big pinch of salt.',
      'With the motor running, add a few spoons of ice water — it turns pale and airy.',
      'Spread into a bowl with the back of a spoon, oil and cumin on top.',
    ],
  },
  {
    id: 'elote',
    title: 'Elote',
    blurb: 'Corn off the cob, mayonnaise, cheese, chili, lime.',
    tags: ['side', 'snack'],
    minutes: 20,
    servings: '4 as a side',
    uses: ['corn', 'mayonnaise', 'cheese', 'cilantro-coriander', 'lemon'],
    optional: ['jalapeno-peppers', 'garlic'],
    seasonings: ['chili powder', 'smoked paprika'],
    steps: [
      'Char the corn in a dry pan until spots are black, then cut it off the cob.',
      'Stir into mayonnaise with grated cheese, chili and lime juice.',
      'Cilantro on top; eat with a spoon.',
    ],
  },
  {
    id: 'watermelon-feta-salad',
    title: 'Watermelon and feta',
    blurb: 'Sweet, salty, cold. Ten minutes and no cooking.',
    tags: ['side', 'snack'],
    minutes: 10,
    servings: '4 as a side',
    uses: ['watermelons', 'feta', 'mint', 'lemon'],
    optional: ['cucumbers', 'basil'],
    seasonings: ['flaky salt', 'black pepper'],
    steps: [
      'Cut the watermelon into rough chunks and drain them for a minute.',
      'Crumble feta over, tear mint on top, and squeeze lemon over everything.',
      'Salt and pepper — the salt is what makes it work.',
    ],
  },
  {
    id: 'roasted-beet-salad',
    title: 'Roasted beet salad',
    blurb: 'Wrap the beets in foil, forget them for an hour, then dress them.',
    tags: ['side'],
    minutes: 65,
    servings: '4 as a side',
    uses: ['beets', 'feta', 'arugula'],
    optional: ['lemon', 'honey', 'shallots', 'vinegar', 'parsley'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Scrub the beets, wrap them in foil with a splash of water, and roast at 400°F for 50–60 minutes.',
      'Rub the skins off with a paper towel while they are still warm.',
      'Cut into wedges and dress with lemon, honey and oil while warm.',
      'Serve over arugula with feta.',
    ],
  },
  {
    id: 'asparagus-with-parmesan',
    title: 'Asparagus with parmesan',
    blurb: 'Roast it hot and briefly; thin spears need eight minutes.',
    tags: ['side'],
    minutes: 18,
    servings: '3 as a side',
    uses: ['asparagus', 'garlic', 'parmesan'],
    optional: ['lemon', 'butter'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Snap the woody ends off and lay the spears on a tray with sliced garlic.',
      'Oil, salt, and roast at 450°F for 8–12 minutes, depending on thickness.',
      'Parmesan and lemon over the top while hot.',
    ],
  },
  {
    id: 'green-beans-with-lemon',
    title: 'Green beans with lemon',
    blurb: 'Blanched, then finished in butter — still squeaky.',
    tags: ['side'],
    minutes: 15,
    servings: '3 as a side',
    uses: ['beans', 'butter', 'lemon'],
    optional: ['garlic', 'shallots'],
    seasonings: ['flaky salt', 'black pepper'],
    steps: [
      'Boil the beans in well-salted water for 4–5 minutes, until just tender.',
      'Drain and shock them in cold water if you are not serving immediately.',
      'Melt butter with a little garlic, toss the beans in it, and finish with lemon.',
    ],
  },
  {
    id: 'peas-with-mint',
    title: 'Peas with mint',
    blurb: 'Frozen peas, fresh mint, butter. Five minutes of work.',
    tags: ['side'],
    minutes: 12,
    servings: '3 as a side',
    uses: ['peas', 'mint', 'butter'],
    optional: ['lemon', 'feta', 'shallots'],
    seasonings: ['salt', 'black pepper'],
    steps: [
      'Cook the peas in salted water or steam them until just done.',
      'Melt butter, add the peas and torn mint, and toss for 30 seconds.',
      'Salt, pepper, lemon if you have it.',
    ],
  },
  {
    id: 'bok-choy-stir-fry',
    title: 'Bok choy with garlic',
    blurb: 'Halve it, sear the cut side, and do not walk away.',
    tags: ['side'],
    minutes: 15,
    servings: '2 as a side',
    uses: ['bok-choy', 'garlic', 'ginger', 'soy-sauce'],
    optional: ['rice', 'shallots'],
    seasonings: ['sesame oil', 'chili flakes'],
    steps: [
      'Halve the bok choy lengthways and wash out the grit between the leaves.',
      'Sear cut-side down in a hot pan for 2 minutes, then turn it.',
      'Add garlic, ginger and a splash of water; cover for a minute.',
      'Soy sauce at the end, off the heat.',
    ],
  },
  {
    id: 'fava-bean-crostini',
    title: 'Fava bean crostini',
    blurb: 'Double-podding is tedious and worth it about once a season.',
    tags: ['snack'],
    minutes: 30,
    servings: '4 as a snack',
    uses: ['fava-beans', 'bread', 'garlic', 'parmesan'],
    optional: ['lemon', 'mint'],
    seasonings: ['olive oil', 'flaky salt', 'black pepper'],
    steps: [
      'Pod the beans, blanch 3 minutes, then slip off the pale outer skins.',
      'Mash them with garlic, parmesan, lemon and oil — warm, not hot.',
      'Spoon onto toast and finish with mint and salt.',
    ],
  },
  {
    id: 'salsa-verde',
    title: 'Salsa verde',
    blurb: 'Tomatillos are sharper than tomatoes and make a better sauce.',
    tags: ['sauce', 'snack'],
    minutes: 20,
    servings: '2 cups',
    uses: ['tomatillos', 'jalapeno-peppers', 'onions', 'garlic'],
    optional: ['cilantro-coriander', 'lemon', 'tortillas'],
    seasonings: ['salt', 'olive oil'],
    steps: [
      'Roast tomatillos, jalapeño, onion and garlic under a broiler until blackened in patches.',
      'Blend with cilantro, salt and a little water — keep it slightly coarse.',
      'Cool before serving; it thickens as it sits.',
    ],
  },
  {
    id: 'couscous-salad',
    title: 'Couscous salad',
    blurb:
      'Pour boiling water on couscous, wait five minutes, add everything else.',
    tags: ['lunch', 'side'],
    minutes: 20,
    servings: '4 as a side',
    uses: ['couscous', 'tomatoes', 'cucumbers', 'parsley', 'lemon'],
    optional: ['mint', 'shallots', 'feta', 'chickpeas', 'sun-dried-tomatoes'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Cover the couscous with boiling water (about the same volume), cover the bowl, and leave 5 minutes.',
      'Fluff it with a fork and break up any lumps while it is still warm.',
      'Fold in diced tomato and cucumber, chopped parsley, lemon juice and plenty of oil.',
      'Salt heavily — couscous takes more than you expect.',
    ],
  },

  // ---------------------------------------------------------------- zucchini
  // The plant that outgrows every plan: five ways to keep up with it, from a
  // five-minute shave to a forty-five-minute bake.
  {
    id: 'zucchini-fritters',
    title: 'Zucchini fritters',
    blurb:
      'The one zucchini recipe that gets better the bigger the zucchini is.',
    tags: ['side', 'snack'],
    minutes: 25,
    servings: '8 fritters',
    uses: ['zucchini', 'eggs', 'flour'],
    optional: ['parmesan', 'dill', 'lemon'],
    steps: [
      'Grate the zucchini, salt it, and leave it in a sieve for ten minutes.',
      'Squeeze it in a towel until it is almost dry — wet zucchini is the reason fritters fall apart.',
      'Fold in the beaten eggs and just enough flour to make a loose batter, then the parmesan and dill.',
      'Fry in a shallow film of oil, a few minutes a side, and drain on a rack rather than a plate.',
    ],
  },
  {
    id: 'zucchini-and-tomato-skillet',
    title: 'Zucchini and tomato skillet',
    blurb: 'Two garden things, one pan, twenty minutes, nothing to look up.',
    tags: ['dinner', 'side'],
    minutes: 20,
    servings: '2 as a main, 4 as a side',
    uses: ['zucchini', 'tomatoes', 'garlic'],
    optional: ['basil', 'parmesan', 'bread'],
    steps: [
      'Cut the zucchini into half-moons and brown them in a wide pan before anything else goes in.',
      'Add the garlic for thirty seconds, then the tomatoes and a pinch of salt.',
      'Cook until the tomatoes collapse but the zucchini still has a bite, and finish with basil.',
      'Good under a fried egg, or with bread to wipe the pan.',
    ],
  },
  {
    id: 'zucchini-carpaccio',
    title: 'Raw zucchini with lemon',
    blurb:
      'Shaved thin and dressed, raw zucchini tastes like a vegetable you never buy.',
    tags: ['side', 'snack'],
    minutes: 10,
    servings: '2',
    uses: ['zucchini', 'lemon', 'parmesan'],
    optional: ['mint', 'parsley'],
    steps: [
      'Shave the zucchini lengthwise as thin as you can — a peeler beats a knife here.',
      'Dress with lemon, salt and oil and leave it five minutes to soften.',
      'Shower with parmesan and torn mint, and grind pepper over the top.',
    ],
  },
  {
    id: 'stuffed-zucchini-boats',
    title: 'Stuffed zucchini boats',
    blurb:
      'Scoop, chop, stuff, bake — the reliable way to use a zucchini the size of a bat.',
    tags: ['dinner'],
    minutes: 45,
    servings: '2',
    uses: ['zucchini', 'tomatoes', 'bread', 'cheese'],
    optional: ['garlic', 'oregano', 'parsley'],
    steps: [
      'Halve the zucchini lengthwise and scoop the middles into a bowl, leaving a wall thick enough to hold.',
      'Fry the chopped middles with garlic, then mix with chopped tomatoes, torn bread and most of the cheese.',
      'Fill the shells, top with the rest of the cheese, and bake at 200C until the tops are brown, about 25 minutes.',
    ],
  },
  {
    id: 'zucchini-pasta',
    title: 'Zucchini pasta',
    blurb:
      'Zucchini cooked down to a sauce, which is the only way it stops being watery.',
    tags: ['dinner'],
    minutes: 25,
    servings: '2',
    uses: ['zucchini', 'pasta', 'garlic', 'parmesan'],
    optional: ['lemon', 'basil'],
    steps: [
      'Cook the pasta, keeping a mug of the water before you drain it.',
      'Grate the zucchini and cook it slowly with garlic and oil until it is a soft green mush — ten minutes at least.',
      'Loosen with pasta water, toss the pasta through, and finish with parmesan and lemon.',
    ],
  },

  // ---------------------------------------------------------------- tomatoes
  // Beyond sauce and salad: the tart, the bake, the ten-minute blister.
  {
    id: 'panzanella',
    title: 'Panzanella',
    blurb: 'Stale bread, ripe tomatoes and enough vinegar to make it a meal.',
    tags: ['lunch', 'side'],
    minutes: 20,
    servings: '4',
    uses: ['tomatoes', 'bread', 'cucumbers'],
    optional: ['onions', 'basil', 'vinegar'],
    steps: [
      'Tear the bread into chunks and toast or dry it out — it has to be hard before it meets the tomatoes.',
      'Salt the chopped tomatoes in a colander for ten minutes and keep the juice that runs off.',
      'Toss bread, tomatoes, cucumbers and sliced onion with oil, vinegar, salt and that tomato juice.',
      'Let it sit fifteen minutes so the bread drinks, then add the basil.',
    ],
  },
  {
    id: 'stuffed-tomatoes',
    title: 'Baked stuffed tomatoes',
    blurb:
      'Hollow a tomato, fill it with breadcrumbs and cheese, and it becomes dinner.',
    tags: ['dinner', 'side'],
    minutes: 35,
    servings: '4',
    uses: ['tomatoes', 'bread', 'cheese'],
    optional: ['garlic', 'basil', 'parsley'],
    steps: [
      'Cut the tops off the tomatoes and scoop out the insides, keeping the pulp.',
      'Chop the bread with the pulp, garlic and herbs, and pack it back into the shells.',
      'Top with cheese and bake at 190C for 20 minutes, until the tops are brown and the sides have slumped.',
    ],
  },
  {
    id: 'tomato-tart',
    title: 'Tomato tart',
    blurb: 'Flour, butter and tomatoes — a tart without a recipe book.',
    tags: ['lunch', 'dinner'],
    minutes: 60,
    servings: '6 slices',
    uses: ['tomatoes', 'flour', 'butter'],
    optional: ['cheese', 'mustard', 'thyme'],
    steps: [
      'Rub cold butter into flour with a pinch of salt until it looks like crumbs, add a splash of water, and press it into a tart tin.',
      'Spread a thin film of mustard over the base if you have it, then a layer of cheese.',
      'Arrange sliced tomatoes on top, salt them, and bake at 200C for 35 to 40 minutes until the pastry is crisp.',
      'Rest it ten minutes before cutting, or the juice runs everywhere.',
    ],
  },
  {
    id: 'blistered-tomatoes',
    title: 'Blistered tomatoes on toast',
    blurb: 'The fastest thing in the catalogue: tomatoes, heat, bread.',
    tags: ['breakfast', 'lunch', 'snack'],
    minutes: 12,
    servings: '2',
    uses: ['tomatoes', 'bread', 'garlic'],
    optional: ['basil', 'cheese', 'butter'],
    steps: [
      'Halve the tomatoes and put them cut-side down in a very hot pan with oil, and do not stir.',
      'Leave them until the faces are black in places and the skins slip, about four minutes.',
      'Rub the toast with garlic, spoon the tomatoes on, and salt them properly.',
    ],
  },
  {
    id: 'tomato-rice',
    title: 'Tomato rice',
    blurb: 'Rice cooked in tomato until it turns the colour of a brick.',
    tags: ['dinner', 'side'],
    minutes: 35,
    servings: '3',
    uses: ['tomatoes', 'rice', 'garlic', 'broth'],
    optional: ['onions', 'bell-peppers', 'lemon'],
    steps: [
      'Grate the tomatoes on a box grater and throw away the skins.',
      'Fry onion and garlic, add the rice and stir until the grains look chalky, then add the tomato.',
      'Add twice the volume of the rice in broth, cover, and cook low for 18 minutes without stirring.',
      'Rest off the heat for ten minutes, then fluff with a fork.',
    ],
  },

  // -------------------------------------------------------------------- kale
  // The cooking-greens family means any of these work with spinach or chard
  // instead; the card says which swap it made.
  {
    id: 'kale-chips',
    title: 'Kale chips',
    blurb: 'One ingredient, one tray, and they vanish before the tray is cool.',
    tags: ['snack'],
    minutes: 20,
    servings: '2',
    uses: ['kale'],
    optional: ['parmesan', 'vinegar'],
    steps: [
      'Strip the leaves off the stems, tear them up, and dry them properly — any water steams instead of crisping.',
      'Toss with oil and salt and spread in one layer. Crowding is the other reason they go limp.',
      'Bake at 150C for 12 to 15 minutes, checking early: they go from green to bitter in a minute.',
    ],
  },
  {
    id: 'massaged-kale-salad',
    title: 'Massaged kale salad',
    blurb:
      'Kale squeezed with lemon is a different vegetable — soft, not chewy.',
    tags: ['lunch', 'side'],
    minutes: 15,
    servings: '2',
    uses: ['kale', 'lemon', 'parmesan'],
    optional: ['bread', 'honey', 'mustard'],
    steps: [
      'Strip and shred the kale, then squeeze it with lemon juice and salt for a full minute, until it darkens and shrinks.',
      'Shake oil, a little honey and mustard together and dress it.',
      'Toss with parmesan and torn toasted bread.',
    ],
  },
  {
    id: 'kale-and-potato-soup',
    title: 'Kale and potato soup',
    blurb:
      'Half a bunch of kale and two potatoes make a pot of something filling.',
    tags: ['dinner', 'lunch'],
    minutes: 40,
    servings: '4',
    uses: ['kale', 'potatoes', 'broth', 'garlic'],
    optional: ['lemon', 'onions', 'parmesan'],
    steps: [
      'Soften onion and garlic, add diced potatoes and broth, and simmer until the potatoes break apart.',
      'Crush a few potatoes against the side of the pot to thicken it.',
      'Add the shredded kale for the last five minutes only, so it stays green.',
      'Finish with lemon and parmesan.',
    ],
  },

  // ------------------------------------------------------------- swiss chard
  // Chard is two vegetables in one bunch: the leaves cook like spinach, the
  // stems need their own recipe (the last one here).
  {
    id: 'chard-and-white-beans',
    title: 'Chard and white beans',
    blurb:
      'The default chard dinner, and the one that makes the stems worth keeping.',
    tags: ['dinner', 'side'],
    minutes: 25,
    servings: '2',
    uses: ['swiss-chard', 'canned-beans', 'garlic'],
    optional: ['lemon', 'bread', 'parmesan'],
    steps: [
      'Separate the stems from the leaves and chop the stems small.',
      'Fry the stems with garlic for a few minutes, then add the wet leaves and a splash of water to wilt them.',
      'Fold in the rinsed beans, warm through, and finish with lemon and a lot of black pepper.',
    ],
  },
  {
    id: 'chard-frittata',
    title: 'Chard frittata',
    blurb: 'Eggs, chard, cheese — breakfast that eats like dinner.',
    tags: ['breakfast', 'lunch'],
    minutes: 30,
    servings: '4',
    uses: ['swiss-chard', 'eggs', 'cheese'],
    optional: ['onions', 'parmesan', 'lemon'],
    steps: [
      'Wilt the chopped chard in a hot oven-proof pan and squeeze out any water.',
      'Pour over beaten eggs with salt and most of the cheese.',
      'Cook on the hob until the edges set, then under the grill until the top is puffed and browned.',
      'Rest it, then cut into wedges — it is better warm than hot.',
    ],
  },
  {
    id: 'chard-gratin',
    title: 'Chard gratin',
    blurb: 'Stems and leaves under a breadcrumb-and-cheese crust.',
    tags: ['side', 'dinner'],
    minutes: 45,
    servings: '4',
    uses: ['swiss-chard', 'bread', 'cheese', 'milk'],
    optional: ['butter', 'garlic', 'thyme'],
    steps: [
      'Cook the chopped stems first, then the leaves, and drain them well.',
      'Warm the milk with garlic and thyme, and use it to wet the chard in a baking dish.',
      'Cover with torn bread and grated cheese dotted with butter, and bake at 200C until the top is crisp.',
    ],
  },
  {
    id: 'chard-stems-agrodolce',
    title: 'Sweet-and-sour chard stems',
    blurb:
      'The stems nobody uses, cooked with vinegar and honey until they glaze.',
    tags: ['side', 'snack'],
    minutes: 25,
    servings: '4 as a side',
    uses: ['swiss-chard', 'vinegar', 'honey'],
    optional: ['garlic', 'lemon', 'peanuts'],
    steps: [
      'Cut the stems into batons and cook them in a little oil until they soften and colour.',
      'Add vinegar and honey and let it reduce to a glaze that coats the stems.',
      'Cool to room temperature before eating — they are much better that way.',
      'The leaves are not used here; give them to the chard and white beans.',
    ],
  },

  // --------------------------------------------------------------- cucumbers
  {
    id: 'smashed-cucumber-salad',
    title: 'Smashed cucumber salad',
    blurb:
      'Smashing a cucumber makes it take a dressing in a way slicing never does.',
    tags: ['side', 'snack'],
    minutes: 10,
    servings: '2',
    uses: ['cucumbers', 'garlic', 'vinegar', 'soy-sauce'],
    optional: ['honey', 'peanuts', 'cilantro-coriander'],
    steps: [
      'Bash the cucumbers with the flat of a knife or the bottom of a jar until they split, then tear them into rough pieces.',
      'Salt them for five minutes and pour off the water that comes out.',
      'Dress with crushed garlic, vinegar, soy sauce and a little honey, and let them sit ten minutes before eating.',
    ],
  },
  {
    id: 'cucumber-agua-fresca',
    title: 'Cucumber agua fresca',
    blurb:
      'Blended cucumber, lemon and honey — the drink for when the garden is ahead of you.',
    tags: ['snack'],
    minutes: 10,
    servings: '1 jug',
    uses: ['cucumbers', 'lemon', 'honey'],
    optional: ['mint'],
    steps: [
      'Blend cucumber with water, lemon juice and honey until smooth.',
      'Strain it if you want it clear, or leave it thick and call it a smoothie.',
      'Chill it hard and add the mint at the last minute.',
    ],
  },
  {
    id: 'cucumber-and-feta-salad',
    title: 'Cucumber and feta salad',
    blurb: 'Cold, salty and sharp — the side for anything off the grill.',
    tags: ['side'],
    minutes: 15,
    servings: '4',
    uses: ['cucumbers', 'feta', 'mint'],
    optional: ['tomatoes', 'lemon', 'onions'],
    steps: [
      'Cut the cucumbers into fat chunks and salt them in a colander for ten minutes.',
      'Toss with crumbled feta, torn mint and a squeeze of lemon.',
      'Dress with oil and more pepper than feels reasonable.',
    ],
  },

  // ------------------------------------------------------------------- tofu
  // Tofu is why a garden can still be dinner in January: it carries whatever
  // the season is giving you.
  {
    id: 'crispy-tofu',
    title: 'Crispy tofu',
    blurb:
      'Pressed, cubed, fried hard. The base for half the other tofu recipes.',
    tags: ['dinner', 'snack'],
    minutes: 25,
    servings: '2',
    uses: ['tofu'],
    optional: ['soy-sauce', 'honey', 'garlic'],
    steps: [
      'Press the tofu under something heavy for ten minutes and cut it into cubes.',
      'Fry it in a generous film of oil without moving it, until one side is properly brown, then turn.',
      'Splash with soy sauce at the very end — it spits, and the sauce glues itself to the crust.',
    ],
  },
  {
    id: 'tofu-scramble',
    title: 'Tofu scramble',
    blurb: 'Crumbled tofu cooked like eggs, which is what it is for.',
    tags: ['breakfast'],
    minutes: 15,
    servings: '2',
    uses: ['tofu', 'onions'],
    optional: ['bell-peppers', 'spinach', 'cheese'],
    seasonings: ['turmeric'],
    steps: [
      'Soften the onion, then crumble the tofu in with your hands rather than cubing it.',
      'Cook until the water has gone and the edges start to catch.',
      'Add turmeric for colour and peppers or spinach if you have them, and salt it more than you think.',
    ],
  },

  {
    id: 'tofu-lettuce-wraps',
    title: 'Tofu lettuce wraps',
    blurb:
      'Crunchy, salty, cold lettuce — dinner in less time than the rice takes.',
    tags: ['lunch', 'dinner'],
    minutes: 25,
    servings: '2',
    uses: ['tofu', 'lettuce', 'soy-sauce', 'ginger'],
    optional: ['peanuts', 'vinegar', 'rice'],
    steps: [
      'Crumble or dice the tofu and fry it hard until it is browned all over.',
      'Add grated ginger, soy sauce and a splash of vinegar, and cook until the pan is almost dry.',
      'Spoon it into lettuce cups and scatter peanuts over the top.',
    ],
  },
  {
    id: 'cold-tofu-with-tomatoes',
    title: 'Cold tofu with tomatoes',
    blurb:
      'Uncooked tofu, ripe tomatoes, soy sauce — a hot-weather lunch in five minutes.',
    tags: ['lunch', 'snack'],
    minutes: 5,
    servings: '2',
    uses: ['tofu', 'tomatoes', 'soy-sauce'],
    optional: ['basil', 'ginger', 'vinegar'],
    steps: [
      'Slice cold tofu into thick slabs and lay it on a plate.',
      'Cut the tomatoes over it so the juice runs down, and salt them.',
      'Spoon over soy sauce, a little vinegar and grated ginger, and eat it cold.',
    ],
  },
  {
    id: 'tofu-and-kale-stir-fry',
    title: 'Tofu and kale stir-fry',
    blurb:
      'Crisp tofu, wilted kale, soy sauce — the weeknight version of both.',
    tags: ['dinner'],
    minutes: 20,
    servings: '2',
    uses: ['tofu', 'kale', 'soy-sauce', 'garlic'],
    optional: ['ginger', 'rice', 'honey'],
    steps: [
      'Fry cubed tofu until browned on at least two sides, then lift it out.',
      'Fry garlic and ginger, add shredded kale with a splash of water, and cover for two minutes.',
      'Return the tofu, add soy sauce and a little honey, and toss until everything is glossy.',
    ],
  },

  // ---------------------------------------------------------------- cabbage
  // The point of the browse list: tick cabbage alone and these still show up.
  {
    id: 'buttered-cabbage',
    title: 'Buttered cabbage',
    blurb:
      'Cabbage cooked slowly in butter until it is sweet. Two ingredients.',
    tags: ['side'],
    minutes: 25,
    servings: '4',
    uses: ['cabbage', 'butter'],
    optional: ['vinegar', 'mustard'],
    steps: [
      'Shred the cabbage and put it in a pan with a knob of butter and a splash of water.',
      'Cover and cook gently for fifteen minutes, stirring now and then, until it collapses.',
      'Uncover, let the water go, and brown it a little at the end. Vinegar or mustard wakes it up.',
    ],
  },
  {
    id: 'charred-cabbage',
    title: 'Charred cabbage',
    blurb:
      'Wedges in a hot pan until the outside is black and the inside is sweet.',
    tags: ['side', 'dinner'],
    minutes: 30,
    servings: '4',
    uses: ['cabbage', 'lemon'],
    optional: ['parmesan', 'mustard', 'mayonnaise'],
    steps: [
      'Cut the cabbage into thick wedges and keep the core in — it holds them together.',
      'Sear cut side down in a hot pan with a little oil until deeply browned, then cover to steam the middle.',
      'Dress with lemon, salt and whatever sharp thing you have, and grate parmesan over it.',
    ],
  },

  // ------------------------------------------------------------- blue zones
  // Adapted from the Blue Zones recipe archive (bluezones.com/recipes), where
  // most of the plant-forward ideas in this file come from. The rule for
  // admitting one: the **main** ingredient must already be on the pantry list,
  // and the dish must be cookable with what the pantry knows how to say. Their
  // flavourings that we do not stock (sumac, dried chiles, tahini, coconut
  // milk, grape syrup) are either dropped or stood in for by something that is
  // — they never become new checkboxes. Each entry names its source page, so an
  // adaptation can be checked against the original.
  {
    id: 'ribollita',
    title: 'Ribollita',
    blurb:
      "Tuscan bread soup: beans, cabbage and yesterday's loaf, cooked until a spoon stands up in it.",
    tags: ['dinner'],
    minutes: 60,
    servings: '4-6 people',
    uses: [
      'cabbage',
      'kale',
      'zucchini',
      'tomatoes',
      'onions',
      'garlic',
      'canned-beans',
      'bread',
    ],
    optional: ['celery', 'carrots', 'parmesan', 'parsley', 'basil'],
    seasonings: ['olive oil', 'bay leaf'],
    steps: [
      'Sweat the onion, celery, carrot and garlic in plenty of oil until soft but not coloured.',
      'Add the tomatoes, cabbage, kale and diced zucchini, and cook ten minutes until everything slumps.',
      'Add two tins of beans with their liquid and enough water to cover; simmer half an hour.',
      'Tear in the stale bread for the last ten minutes — it is what makes it ribollita and not minestrone.',
      'Finish with parmesan, parsley and a thread of raw oil. It is better the second day, which is the point.',
    ],
  },
  {
    id: 'tuscan-beans',
    title: 'Tuscan beans',
    blurb:
      'White beans, sun-dried tomatoes and garlic in one skillet — ten minutes that taste like an hour.',
    tags: ['dinner', 'lunch'],
    minutes: 25,
    servings: '3 people',
    uses: [
      'canned-beans',
      'spinach',
      'onions',
      'garlic',
      'sun-dried-tomatoes',
      'broth',
    ],
    optional: ['tomato-sauce', 'bread', 'pasta', 'parmesan', 'basil'],
    seasonings: ['italian seasoning', 'red pepper flakes', 'olive oil'],
    steps: [
      'Soften the onion and garlic in oil, five minutes, without browning them.',
      'Add chopped sun-dried tomatoes and a spoon of tomato sauce, and fry until it smells sweet.',
      'Pour in the broth, add the drained beans, and simmer until the liquid is a sauce rather than a soup.',
      'Wilt the spinach in at the end and eat it with bread, or over pasta.',
    ],
  },
  {
    id: 'spicy-eggplant-with-garlic',
    title: 'Spicy eggplant with garlic',
    blurb:
      'Sichuan-style: eggplant fried hard, then glazed with garlic, ginger and black vinegar.',
    tags: ['side', 'dinner'],
    minutes: 25,
    servings: '3 as a side',
    uses: ['eggplants', 'garlic', 'ginger', 'soy-sauce', 'vinegar', 'sugar'],
    optional: ['onions', 'rice', 'broth'],
    seasonings: ['chili oil', 'red pepper flakes'],
    steps: [
      'Stir the soy sauce, vinegar, sugar and a splash of broth together in a bowl before you start.',
      'Cut the eggplant into fingers and fry them in a very hot pan until the outsides are browned and the insides are collapsing.',
      'Add the garlic and ginger for thirty seconds, then the sauce, and toss until the eggplant has drunk it all.',
      'Long thin eggplants are worth looking for; the fat globe ones need longer and more oil.',
    ],
  },

  // bluezones.com/recipe/lemon-and-herb-roasted-potatoes
  {
    id: 'greek-lemon-potatoes',
    title: 'Greek lemon potatoes',
    blurb:
      'Roasted in lemon, oil and broth until the liquid becomes the sauce — the Greek way with potatoes.',
    tags: ['side'],
    minutes: 75,
    servings: '6 as a side',
    uses: ['potatoes', 'garlic', 'lemon', 'broth'],
    optional: ['oregano', 'mint'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Cut the potatoes into thin wedges and toss them in a baking dish with the garlic, lemon juice, oil and broth.',
      'Roast at 450°F for 40 minutes, turning once, until they start to brown.',
      'Scatter the oregano and mint over, add more broth if the dish looks dry, and give it another 30 minutes.',
      'They should end up soft, sticky and glossed with whatever is left in the pan.',
    ],
  },

  // bluezones.com/recipe/roasted-potatoes-green-beans-with-mustard-drizzle
  {
    id: 'potatoes-and-green-beans',
    title: 'Roasted potatoes and green beans',
    blurb:
      'One pan — crisp potatoes, blistered beans, chickpeas — under a mustard dressing sharp enough for all three.',
    tags: ['dinner', 'side'],
    minutes: 40,
    servings: '3-4 people',
    uses: ['potatoes', 'beans', 'garlic', 'chickpeas', 'mustard', 'vinegar'],
    optional: ['honey', 'parsley'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Toss halved potatoes with sliced garlic and oil, and roast at 425°F for 25 minutes.',
      'Add the green beans and the drained chickpeas, and roast 10 minutes more — the beans want to blister, not soften.',
      'Whisk mustard, vinegar, oil and a spoon of honey while it roasts.',
      'Tip everything onto a platter and pour the dressing over while it is still hot.',
    ],
  },

  // bluezones.com/recipe/warm-brussels-sprouts-salad
  {
    id: 'warm-brussels-sprouts-salad',
    title: 'Warm Brussels sprouts salad',
    blurb:
      'Shredded sprouts roasted until the edges go dark, then dressed hot with mustard and lemon.',
    tags: ['side'],
    minutes: 35,
    servings: '4 as a side',
    uses: ['brussels-sprouts', 'shallots', 'garlic', 'mustard', 'lemon'],
    optional: ['honey', 'bread', 'parmesan'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Slice the sprouts as thin as you can and spread them on a tray with the minced shallot and oil.',
      'Roast at 400°F for 25 minutes, stirring once, until the thin edges are dark and crisp.',
      'Whisk mustard, lemon juice, grated garlic and oil — a spoon of honey if you want it rounder.',
      'Dress them in the bowl, not on the tray, with breadcrumbs or parmesan for crunch.',
    ],
  },

  // bluezones.com/recipe/fennel-tomato-and-basil-salad-with-lemon-vinaigrette
  {
    id: 'fennel-tomato-salad',
    title: 'Fennel, tomato and basil salad',
    blurb:
      'Shaved fennel, ripe tomatoes, torn basil — the anise crunch is the whole point of it.',
    tags: ['side', 'lunch'],
    minutes: 15,
    servings: '4 as a side',
    uses: ['fennel', 'tomatoes', 'basil', 'lemon', 'shallots'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Soak the minced shallot in the lemon juice and a pinch of salt while you cut the vegetables.',
      'Trim the fennel, halve it and slice it as thin as you can — a mandoline earns its drawer here.',
      'Whisk oil into the lemon and shallot until it thickens, then toss everything together.',
      'Cut the tomatoes over the bowl so their juice goes into the dressing.',
    ],
  },

  // bluezones.com/recipe/blue-zones-sardinian-spinach-with-pecorino-cheese
  {
    id: 'sardinian-spinach',
    title: 'Sardinian spinach with pecorino',
    blurb:
      'Blanched spinach under raw garlic, basil and melted pecorino — a Sardinian summer salad, served warm.',
    tags: ['side', 'lunch'],
    minutes: 20,
    servings: '4 as a side',
    uses: ['spinach', 'garlic', 'basil', 'parmesan'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Blanch the spinach in salted water for a minute or two, then drain it hard — wet spinach waters down the dressing.',
      'Sliver the garlic and shred the basil, and toss both through the warm spinach with oil, salt and pepper.',
      'Divide between small ovenproof dishes, cover with shaved parmesan, and bake at 400°F until the edges brown.',
      'It takes about four minutes, and it is worth eating straight away.',
    ],
  },

  // bluezones.com/recipe/kale-pesto
  {
    id: 'kale-pesto',
    title: 'Kale pesto',
    blurb:
      'Kale instead of basil, with whatever soft herb is in the garden for the bite — good on pasta, better on toast.',
    tags: ['sauce'],
    minutes: 10,
    servings: 'makes about a cup',
    uses: ['kale', 'garlic', 'lemon'],
    optional: ['parmesan', 'chives', 'parsley', 'onions', 'pasta', 'bread'],
    seasonings: ['tarragon', 'anchovy', 'olive oil', 'black pepper'],
    steps: [
      'Blitz the kale, the garlic and the lemon juice with whatever soft herbs you have — chives, tarragon, parsley — until it is a rough paste.',
      'Keep the machine running and pour the oil in slowly; stop before it turns to puree.',
      'Anchovy or parmesan does the savoury half of the job — either, or neither, but taste before you add salt.',
      'Keeps five days in the fridge under a film of oil; it darkens but it does not go off.',
    ],
  },

  // bluezones.com/recipe/baked-rosemary-chickpeas
  {
    id: 'baked-rosemary-chickpeas',
    title: 'Baked rosemary chickpeas',
    blurb:
      'Ikarian: chickpeas baked with a whole head of garlic and rosemary until the onions go sticky.',
    tags: ['side', 'snack'],
    minutes: 90,
    servings: '4 as a side',
    uses: ['chickpeas', 'garlic', 'onions', 'lemon'],
    optional: ['honey'],
    seasonings: ['rosemary', 'olive oil', 'black pepper'],
    steps: [
      'Drain two tins of chickpeas into a heavy baking dish, cut the top off a head of garlic and bury it in.',
      'Rub sliced onions with oil and a spoon of honey — grape syrup is the original, honey is what is in the cupboard — and add them with the rosemary.',
      'Cover with foil and bake at 450°F for an hour, then uncovered for 30 minutes until the onions catch.',
      'Finish with lemon juice and zest and more oil than feels sensible.',
    ],
  },

  // bluezones.com/recipe/sweet-potato-black-bean-salad
  {
    id: 'sweet-potato-black-bean-salad',
    title: 'Sweet potato and black bean salad',
    blurb:
      'Roasted sweet potato and black beans, cool and sharp with lime — the dish that survives the walk to a picnic.',
    tags: ['side', 'lunch'],
    minutes: 45,
    servings: '6 as a side',
    uses: [
      'sweet-potatoes',
      'canned-beans',
      'bell-peppers',
      'onions',
      'celery',
      'cilantro-coriander',
      'lemon',
    ],
    optional: ['avocado', 'jalapeno-peppers'],
    seasonings: ['cumin', 'chili powder', 'olive oil'],
    steps: [
      'Toss cubed sweet potato with oil and roast at 375°F for 30-40 minutes, then let it cool — warm potato will mash into the beans.',
      'Chop the pepper, onion and celery small and combine with the drained beans and most of the cilantro.',
      'Dress with lime juice, oil, cumin and a little chili, then fold the cooled potato in gently.',
      'It wants an hour in the fridge before serving, and more lime than you think.',
    ],
  },

  // bluezones.com/recipe/red-bean-sweet-potato-hash-recipe
  {
    id: 'red-bean-sweet-potato-hash',
    title: 'Red bean and sweet potato hash',
    blurb:
      'Sweet potato and kidney beans browned in one pan, with thyme and oregano doing the seasoning.',
    tags: ['breakfast', 'dinner'],
    minutes: 25,
    servings: '2 people',
    uses: ['sweet-potatoes', 'canned-beans', 'onions', 'garlic'],
    optional: ['thyme', 'oregano', 'eggs'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Cook a diced sweet potato in a covered pan with a splash of water until a knife goes through it, then uncover and let it brown.',
      'Add the onion and garlic and cook until soft, then the drained beans.',
      'Crush a few of the beans against the pan to thicken it, and season with thyme and oregano.',
      'An egg on top makes it breakfast; nothing on top makes it a side.',
    ],
  },

  // bluezones.com/recipe/southwestern-lettuce-wraps
  {
    id: 'southwestern-lettuce-wraps',
    title: 'Southwestern lettuce wraps',
    blurb:
      'Corn, black beans and sweet pepper piled into cold lettuce leaves with too much lime.',
    tags: ['lunch', 'snack'],
    minutes: 20,
    servings: '2 people',
    uses: [
      'lettuce',
      'corn',
      'canned-beans',
      'bell-peppers',
      'onions',
      'garlic',
      'cilantro-coriander',
      'lemon',
    ],
    optional: ['avocado', 'tomatoes', 'jalapeno-peppers'],
    seasonings: ['chili powder', 'hot sauce', 'olive oil'],
    steps: [
      'Soften the pepper and onion in a hot pan, then add the corn and garlic and cook until the corn starts to colour.',
      'Stir in the beans, cilantro, chili powder and lime juice, and heat it through.',
      'Let it cool for five minutes — hot filling wilts the leaves and the whole thing collapses.',
      'Spoon into lettuce cups with avocado and tomato, and hot sauce on the table.',
    ],
  },

  // bluezones.com/recipe/broccoli-peanut-soup
  {
    id: 'broccoli-peanut-soup',
    title: 'Broccoli peanut soup',
    blurb:
      'Peanut butter in a broccoli soup sounds wrong and tastes like satay — keep it chunky.',
    tags: ['dinner', 'lunch'],
    minutes: 40,
    servings: '4 people',
    uses: ['broccoli', 'peanut-butter', 'broth', 'onions', 'garlic'],
    optional: ['carrots', 'lemon', 'peanuts', 'rice', 'bread'],
    seasonings: ['curry powder', 'red pepper flakes', 'olive oil'],
    steps: [
      'Soften the onion, then the garlic and carrot, in oil until they are golden rather than glassy.',
      'Add the broth and curry powder, simmer ten minutes, then blend only roughly — this soup is better with lumps.',
      'Whisk the peanut butter in half at a time, and keep the heat low or it will split.',
      'Steam the broccoli separately for five minutes and stir it in at the end so it stays green.',
      'Lemon, salt and chili flakes at the table; peanuts on top if there are any.',
    ],
  },

  // bluezones.com/recipe/curried-cauliflower-soup
  {
    id: 'curried-cauliflower-soup',
    title: 'Curried cauliflower soup',
    blurb:
      'One head of cauliflower, a spoon of turmeric and enough curry powder to make it worth freezing half.',
    tags: ['dinner', 'lunch'],
    minutes: 35,
    servings: '4 people',
    uses: ['cauliflower', 'onions', 'milk', 'cilantro-coriander'],
    optional: ['bread', 'lemon'],
    seasonings: ['turmeric', 'curry powder', 'cumin', 'cinnamon', 'olive oil'],
    steps: [
      'Cook the onion slowly in oil until it is properly golden — that sweetness is the body of the soup.',
      'Add the cauliflower, milk, turmeric, curry powder, cumin and a pinch of cinnamon, plus water to cover.',
      'Simmer ten minutes until the cauliflower gives, then blend smooth.',
      'Stir the cilantro in off the heat so it stays green, and taste for salt.',
    ],
  },

  // bluezones.com/recipe/pineapple-cauliflower-fried-rice (pineapple and
  // mushrooms dropped: neither is on the pantry list, and it is better without)
  {
    id: 'cauliflower-fried-rice',
    title: 'Cauliflower fried rice',
    blurb:
      'Grated cauliflower standing in for half the rice — the pan gets hotter and dinner comes sooner.',
    tags: ['dinner'],
    minutes: 30,
    servings: '3 people',
    uses: [
      'cauliflower',
      'rice',
      'carrots',
      'peas',
      'garlic',
      'onions',
      'soy-sauce',
    ],
    optional: ['eggs', 'tofu', 'chives'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Grate the cauliflower on the coarse side of a box grater — a food processor turns it to porridge.',
      'Fry onion, garlic and diced carrot in a hot pan until the carrot is nearly done.',
      'Add the cauliflower and peas and cook without stirring too much, so it browns instead of steaming.',
      'Soy sauce last, off the heat, and a fried egg on top if you want it to be dinner.',
    ],
  },

  // bluezones.com/recipe/baked-falafel-bowl-creamy-dill-sauce
  {
    id: 'falafel',
    title: 'Falafel',
    blurb:
      'Canned chickpeas, herbs and flour, flattened and baked — the bowl version without a fryer.',
    tags: ['lunch', 'snack'],
    minutes: 30,
    servings: 'makes about 12',
    uses: [
      'chickpeas',
      'onions',
      'garlic',
      'parsley',
      'cilantro-coriander',
      'flour',
    ],
    optional: ['lemon', 'tortillas', 'lettuce', 'tomatoes', 'cucumbers'],
    seasonings: ['cumin', 'coriander', 'olive oil'],
    steps: [
      'Pulse the drained chickpeas with onion, garlic, parsley and cilantro until it is coarse crumbs, not paste.',
      'Add cumin, coriander and enough flour to make a mix that holds when you squeeze it — tinned chickpeas are wetter than soaked ones.',
      'Shape flat patties, oil them, and bake at 400°F for 20 minutes, turning once.',
      'Serve in flatbread with lettuce, tomato and cucumber, and lemon over everything.',
    ],
  },

  // bluezones.com/recipe/toasted-fregula-with-asparagus
  {
    id: 'toasted-orzo-asparagus',
    title: 'Toasted orzo with asparagus',
    blurb:
      'Sardinian fregula, done with orzo: toast the pasta dry first, then let the broth do the rest.',
    tags: ['side', 'dinner'],
    minutes: 45,
    servings: '4 as a side',
    uses: ['orzo', 'asparagus', 'onions', 'broth', 'parmesan'],
    optional: ['lemon', 'butter'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Soften the onion and asparagus in oil for five minutes, then add the dry orzo and toast it until it smells nutty.',
      'Add the broth a ladle at a time, letting each one go before the next — about ten minutes.',
      'Take it off the heat, cover, and leave it thirty minutes; the pasta finishes in its own steam and stays separate.',
      'Parmesan, lemon and oil at the end, and eat it warm rather than hot.',
    ],
  },

  // bluezones.com/recipe/mashed-potatoes-creamy-golden-gravy
  {
    id: 'mashed-potatoes-golden-gravy',
    title: 'Mashed potatoes with golden gravy',
    blurb:
      'Mashed potatoes and a gravy built from broth and soy sauce — no roast, no drippings.',
    tags: ['side'],
    minutes: 45,
    servings: '4 people',
    uses: ['potatoes', 'broth', 'soy-sauce', 'flour', 'milk'],
    optional: ['butter', 'garlic'],
    seasonings: ['black pepper', 'olive oil'],
    steps: [
      'Boil peeled potatoes until a knife slides in, then mash them with warm milk — cold milk makes them gluey.',
      'For the gravy, cook the flour in a little oil for a minute, then whisk in the broth so it does not lump.',
      'Soy sauce is the salt and the savoury both; add it a little at a time and taste.',
      'Pepper heavily and pour it over the bowl at the table.',
    ],
  },

  // bluezones.com/recipe/sweet-potato-cakes-recipe
  {
    id: 'sweet-potato-cakes',
    title: 'Sweet potato cakes',
    blurb:
      'Grated sweet potato fried into crisp-edged cakes, with mashed avocado and chili spooned over.',
    tags: ['breakfast', 'lunch'],
    minutes: 35,
    servings: '4 people',
    uses: ['sweet-potatoes', 'onions', 'flour'],
    optional: [
      'garlic',
      'ginger',
      'jalapeno-peppers',
      'cilantro-coriander',
      'avocado',
      'lemon',
      'eggs',
    ],
    seasonings: ['cornstarch', 'olive oil', 'black pepper'],
    steps: [
      'Grate the sweet potato, rinse it under cold water and squeeze it dry in a towel — this is the difference between a cake and a soggy pile.',
      'Mix it with the chopped onion and flour, plus whatever of the garlic, ginger and chili you have, and season hard.',
      'Fry in a well-oiled pan over medium heat, three or four minutes a side, and do not crowd them.',
      'Mash the avocado with lime juice and the rest of the chili, and spoon it on top.',
    ],
  },
  // ------------------------------------------------------------- moosewood
  // The Moosewood Cookbook (Mollie Katzen, 1977; revised 2000) — the book this
  // app is shaped like, because a garden in July and a 1970s vegetarian
  // cookbook are answering the same question. Same admission rule as the Blue
  // Zones import above: the **main** ingredient is already a pantry id, and the
  // dish is cookable with what the pantry can say. Everything the book leans on
  // that we do not stock — mushrooms, sour cream, yogurt, tahini, bulgur,
  // walnuts, almonds, molasses, cornmeal — is dropped or stood in for (peanuts
  // for almonds, honey for molasses, vinegar where the book pours sherry), and
  // the tabouli is left out entirely because the cupboard has no bulgur and
  // `couscous-salad` already covers it. Each entry is an adaptation written in
  // our own words under the book's name for it, not a transcription of the
  // page: the page recommends, the book has the recipe.
  //
  // Page numbers are the book's own index, so an adaptation can be checked
  // against the original.
  {
    id: 'gypsy-soup',
    title: 'Gypsy soup',
    blurb:
      'The one everybody cooks from this book: sweet potato and chickpea soup, orange with paprika and turmeric.',
    tags: ['dinner', 'lunch'],
    minutes: 45,
    servings: '4-6 people',
    uses: [
      'sweet-potatoes',
      'chickpeas',
      'tomatoes',
      'bell-peppers',
      'onions',
      'garlic',
    ],
    optional: [
      'celery',
      'carrots',
      'spinach',
      'rice',
      'lemon',
      'parsley',
      'soy-sauce',
    ],
    seasonings: ['paprika', 'turmeric', 'cinnamon', 'bay leaf', 'olive oil'],
    steps: [
      'Soften the onion, garlic and peppers in oil for ten minutes, then stir in a heaped spoon of paprika, half as much turmeric and a pinch of cinnamon — let the spices fry, not just sit in the pot.',
      'Add diced sweet potato, tomatoes and a tin of chickpeas with its liquid, plus water or broth to cover.',
      'Simmer twenty-five minutes, until the sweet potato gives way at the edge of a spoon.',
      'Season with soy sauce rather than salt, and finish with lemon and parsley off the heat — it needs more acid than you expect.',
    ],
  },

  // moosewood cookbook, p. 27
  {
    id: 'russian-cabbage-borscht',
    title: 'Russian cabbage borscht',
    blurb:
      'Beet soup the colour of a bruise, with cabbage and a spoon of honey to keep it from tasting like soil.',
    tags: ['dinner', 'lunch'],
    minutes: 75,
    servings: '4-6 people',
    uses: ['beets', 'cabbage', 'potatoes', 'onions', 'garlic', 'broth'],
    optional: [
      'carrots',
      'celery',
      'tomato-sauce',
      'lemon',
      'honey',
      'vinegar',
      'dill',
      'milk',
      'bread',
    ],
    seasonings: ['bay leaf', 'black pepper', 'olive oil'],
    steps: [
      'Grate or julienne the beets and cook them with the onion and garlic in oil for ten minutes, until the pan smells sweet rather than earthy.',
      'Add the shredded cabbage, diced potato, a bay leaf and enough broth to cover; simmer until the beet is tender, half an hour or so.',
      'Sour it at the end with vinegar or lemon, and round it with honey. Taste twice — borscht is under-seasoned far more often than over.',
      'Swirl milk through at the table if there is no sour cream, and use more dill than feels sensible.',
    ],
  },

  // moosewood cookbook, p. 22
  {
    id: 'gingered-carrot-soup',
    title: 'Gingered carrot soup',
    blurb:
      'Carrots and ginger cooked soft and blended smooth. Cheap, orange, and better than it has any right to be.',
    tags: ['dinner', 'lunch'],
    minutes: 40,
    servings: '4 people',
    uses: ['carrots', 'ginger', 'onions', 'broth'],
    optional: [
      'potatoes',
      'milk',
      'butter',
      'lemon',
      'cilantro-coriander',
      'peanuts',
      'bread',
    ],
    seasonings: ['cumin', 'turmeric', 'black pepper', 'olive oil'],
    steps: [
      'Sweat the onion in butter or oil until translucent, then add a thumb of grated ginger and a spoon of cumin and cook one minute more.',
      'Add sliced carrots and a diced potato if you want body, then broth to cover; simmer twenty minutes.',
      'Blend until completely smooth — gritty carrot soup is a different, worse dish.',
      'Loosen with milk, sharpen with lemon, and scatter toasted peanuts over the top.',
    ],
  },

  // moosewood cookbook — the book sours its black bean soup with sherry
  {
    id: 'black-bean-soup',
    title: 'Black bean soup',
    blurb:
      'Two tins of black beans and a lot of onion, cooked down until it turns to velvet.',
    tags: ['dinner', 'lunch'],
    minutes: 40,
    servings: '4 people',
    uses: ['canned-beans', 'onions', 'garlic', 'lemon'],
    optional: [
      'bell-peppers',
      'celery',
      'carrots',
      'tomato-sauce',
      'rice',
      'bread',
      'avocado',
      'cheese',
      'jalapeno-peppers',
      'vinegar',
    ],
    seasonings: ['cumin', 'oregano', 'bay leaf', 'black pepper', 'olive oil'],
    steps: [
      'Cook a big diced onion slowly for ten minutes until it is sweet; add the garlic, cumin and oregano at the end so they do not burn.',
      'Add two tins of beans with their liquid, a bay leaf and a cup of water, and simmer twenty minutes.',
      'Mash a third of the soup against the side of the pot and stir it back in — that thickens it without flour.',
      'Finish with lemon, which is what stands in for the sour cream, and eat it over rice or with bread.',
    ],
  },
  // moosewood cookbook — mushrooms dropped from the original
  {
    id: 'hot-and-sour-soup',
    title: 'Hot and sour soup',
    blurb:
      'Tofu, cabbage and carrot in a peppery vinegar broth: the takeaway one, made at home for a third of the money.',
    tags: ['dinner', 'lunch'],
    minutes: 30,
    servings: '3-4 people',
    uses: ['tofu', 'cabbage', 'carrots', 'soy-sauce', 'vinegar', 'ginger'],
    optional: ['eggs', 'garlic', 'broth', 'rice', 'jalapeno-peppers', 'onions'],
    seasonings: ['white pepper', 'sesame oil', 'cornstarch'],
    steps: [
      'Bring broth, or water with soy sauce, to a simmer with shredded cabbage, carrot batons and grated ginger.',
      'Add cubes of tofu and cook five minutes, then season with vinegar and white pepper until it is both sour and hot — more than feels polite.',
      'Thicken with a slurry of cornstarch and water, stirring, until the broth coats the back of a spoon.',
      'Stream in a beaten egg, stir once, and stop. Stirring twice shreds it into threads.',
    ],
  },

  // moosewood cookbook, p. 31
  {
    id: 'gazpacho',
    title: 'Gazpacho',
    blurb:
      'Tomatoes, cucumber and bread blended cold with vinegar — the answer to a glut and a heatwave at once.',
    tags: ['lunch', 'dinner'],
    minutes: 20,
    servings: '4 people',
    uses: [
      'tomatoes',
      'cucumbers',
      'bell-peppers',
      'onions',
      'garlic',
      'bread',
      'vinegar',
    ],
    optional: ['jalapeno-peppers', 'basil', 'parsley'],
    seasonings: ['tarragon', 'olive oil', 'cumin', 'black pepper'],
    steps: [
      'Tear half a stale roll, or a slice of bread, and soak it in water for a minute, then squeeze it out. The bread is what makes this soup and not salad.',
      'Blend tomatoes, cucumber, pepper, onion, garlic, the bread and a good glug of oil until smooth, then add vinegar and salt and blend again.',
      'Chill at least an hour — at room temperature it tastes of almost nothing — and thin with cold water before it goes to the table.',
      'Dice a little more cucumber and pepper over the top, and pass the oil.',
    ],
  },

  // moosewood cookbook, pp. 13-14
  {
    id: 'onion-soup',
    title: 'Onion soup',
    blurb:
      'Four onions cooked very slowly until jammy, then bread and cheese under the grill.',
    tags: ['dinner', 'lunch'],
    minutes: 70,
    servings: '4 people',
    uses: ['onions', 'broth', 'bread', 'cheese'],
    optional: [
      'butter',
      'garlic',
      'thyme',
      'vinegar',
      'flour',
      'parmesan',
      'potatoes',
    ],
    seasonings: ['bay leaf', 'black pepper'],
    steps: [
      'Slice the onions thin and cook them in butter on the lowest heat for forty minutes, stirring now and then. There is no shortcut that tastes the same.',
      'Dust with a spoon of flour, stir, then add broth and a bay leaf and simmer twenty minutes.',
      'A splash of vinegar at the end keeps forty minutes of onion from turning sweet.',
      'Ladle into bowls, float toast on top, cover with cheese, and grill until it blisters and browns.',
    ],
  },

  // moosewood cookbook — the potluck page
  {
    id: 'spinach-rice-casserole',
    title: 'Spinach-rice casserole',
    blurb:
      'Rice, spinach, cheddar and egg baked into a custardy slab. Feeds a table and reheats better than it started.',
    tags: ['dinner', 'lunch'],
    minutes: 60,
    servings: '6 people',
    uses: ['spinach', 'rice', 'cheddar', 'eggs', 'milk', 'onions'],
    optional: ['garlic', 'cheese', 'parmesan', 'bread', 'butter', 'tomatoes'],
    seasonings: ['nutmeg', 'black pepper'],
    steps: [
      'Cook the rice and let it cool a little — hot rice drinks the egg and the casserole goes dense.',
      'Wilt a big pile of spinach with the onion and garlic, then squeeze out as much water as you can. Wet spinach is why these turn out soupy.',
      'Beat the eggs with milk, nutmeg, salt and pepper, and fold in the rice, the spinach and most of the cheese.',
      'Bake at 350°F for 35-40 minutes, until set with a slight wobble, and let it stand ten minutes before cutting.',
    ],
  },
  // moosewood cookbook — potato-crust cauliflower pie
  {
    id: 'cauliflower-cheese-pie',
    title: 'Cauliflower-cheese pie',
    blurb:
      'A grated-potato crust under cauliflower and cheese custard. The most-imitated page in the book.',
    tags: ['dinner'],
    minutes: 75,
    servings: '6 people',
    uses: ['cauliflower', 'cheese', 'eggs', 'potatoes', 'onions'],
    optional: [
      'cheddar',
      'milk',
      'bread',
      'butter',
      'garlic',
      'parsley',
      'mustard',
    ],
    seasonings: ['nutmeg', 'black pepper', 'paprika'],
    steps: [
      'Grate the potatoes, squeeze them dry in a towel, and press into an oiled pie dish with salt; bake blind at 400°F for twenty minutes until the edges brown.',
      'Steam the cauliflower florets five minutes — cooked but not collapsing — and scatter them over the crust with the softened onion.',
      'Beat the eggs with milk, nutmeg, mustard and salt, pour it over, and cover the top with grated cheese.',
      'Bake at 375°F for 35 minutes until puffed and set. Rest it before slicing, or the crust will not hold.',
    ],
  },

  // moosewood cookbook, pp. 156-157 — almonds stood in for by peanuts
  {
    id: 'eggplant-enchiladas',
    title: 'Eggplant enchiladas',
    blurb:
      "Fried eggplant and cheese rolled in tortillas under tomato sauce: the book's answer to a mountain of aubergines.",
    tags: ['dinner'],
    minutes: 60,
    servings: '4 people',
    uses: [
      'eggplants',
      'tortillas',
      'cheese',
      'tomato-sauce',
      'onions',
      'garlic',
    ],
    optional: [
      'jalapeno-peppers',
      'avocado',
      'lettuce',
      'canned-beans',
      'peanuts',
      'cilantro-coriander',
      'vinegar',
    ],
    seasonings: ['cumin', 'oregano', 'chili powder', 'olive oil'],
    steps: [
      'Dice the eggplant and fry it hard in oil until it is browned and collapsing, then fold in the onion, garlic and cumin off the heat.',
      'Warm the tortillas so they roll without cracking, and dip each one in the tomato sauce.',
      'Roll eggplant and cheese into each tortilla, pack them seam down in a dish, pour the rest of the sauce over and top with cheese.',
      'Bake at 375°F for 25 minutes. Toasted peanuts in place of the almonds is the swap the pantry allows.',
    ],
  },

  // moosewood cookbook, p. 104
  {
    id: 'gado-gado',
    title: 'Gado-gado',
    blurb:
      'Warm vegetables under a thick peanut sauce, with egg and tofu on top — a salad that eats like dinner.',
    tags: ['dinner', 'lunch'],
    minutes: 40,
    servings: '4 people',
    uses: ['peanut-butter', 'cabbage', 'potatoes', 'tofu', 'cucumbers', 'eggs'],
    optional: [
      'beans',
      'carrots',
      'peanuts',
      'soy-sauce',
      'lemon',
      'garlic',
      'rice',
    ],
    seasonings: ['chili powder', 'sugar'],
    steps: [
      'Boil the potatoes, blanch the cabbage and green beans, and hard-boil the eggs — everything goes on the plate warm, not cold.',
      'Fry cubes of tofu until they are golden on two sides.',
      'Warm the peanut butter with water, soy sauce, lemon, garlic and a pinch of chili until it pours like thick cream.',
      'Pile the vegetables up, pour the sauce over, and put the egg and tofu on top. Cucumber on the side.',
    ],
  },

  // moosewood cookbook — cabbage rolls
  {
    id: 'stuffed-cabbage',
    title: 'Stuffed cabbage',
    blurb:
      'Cabbage leaves rolled around rice and onion, baked in tomato sauce until you can cut them with a spoon.',
    tags: ['dinner'],
    minutes: 90,
    servings: '6 people',
    uses: ['cabbage', 'rice', 'onions', 'tomato-sauce'],
    optional: [
      'eggs',
      'cheese',
      'turkey',
      'parmesan',
      'carrots',
      'vinegar',
      'honey',
      'dill',
    ],
    seasonings: ['paprika', 'bay leaf', 'black pepper'],
    steps: [
      'Core a cabbage and dunk it in boiling water a minute at a time until the leaves peel off without tearing.',
      'Mix cooked rice with softened onion, salt and pepper, and an egg if you have one; roll a spoonful into each leaf and tuck the ends under.',
      'Pack them seam down in a pot, pour tomato sauce loosened with honey and vinegar halfway up, and add a bay leaf.',
      'Cover and bake at 350°F for an hour. They are better the next day, and the sauce is the point.',
    ],
  },
  // moosewood cookbook — molasses stood in for by honey
  {
    id: 'baked-beans',
    title: 'Baked beans',
    blurb:
      'Dried beans cooked slow with mustard, honey and tomato. A pot for a long afternoon, and better reheated.',
    tags: ['dinner', 'side'],
    minutes: 180,
    servings: '6 people',
    uses: ['dry-beans', 'onions', 'mustard', 'tomato-sauce', 'honey'],
    optional: [
      'canned-beans',
      'bread',
      'vinegar',
      'garlic',
      'jalapeno-peppers',
      'turkey-bacon',
    ],
    seasonings: ['bay leaf', 'black pepper', 'smoked paprika'],
    steps: [
      'Soak the beans overnight, then boil them twenty minutes and throw that water away — most of the gas goes with it.',
      'Mix tomato sauce, honey, mustard, paprika and a lot of chopped onion, and stir it through the beans with enough water to cover.',
      'Bake covered at 300°F for two hours, then uncovered for one more, until the sauce is thick and the beans give but do not disintegrate.',
      'Vinegar at the table if you want them sharper; turkey bacon in the pot if you want them smoky.',
    ],
  },

  // moosewood cookbook, pp. 144-145
  {
    id: 'tostadas',
    title: 'Tostadas',
    blurb:
      'Crisp tortillas loaded with beans, cheese, lettuce and whatever the garden is giving that week.',
    tags: ['lunch', 'dinner'],
    minutes: 25,
    servings: '2-3 people',
    uses: [
      'tortillas',
      'canned-beans',
      'cheese',
      'lettuce',
      'tomatoes',
      'avocado',
    ],
    optional: [
      'jalapeno-peppers',
      'onions',
      'cilantro-coriander',
      'lemon',
      'radishes',
    ],
    seasonings: ['cumin', 'chili powder', 'olive oil'],
    steps: [
      'Brush the tortillas with oil and toast them in a hot oven, or a dry pan, until they are brittle and smell like popcorn.',
      'Warm the beans with cumin and a little of their liquid, then mash them roughly.',
      'Spread beans on a tortilla while it is still warm, then cheese, then lettuce, tomato and avocado.',
      'Build them at the table. A tostada stacked in advance is a salad and a broken cracker.',
    ],
  },

  // moosewood cookbook — vinegar first, mayonnaise second
  {
    id: 'potato-salad',
    title: 'Potato salad',
    blurb:
      'Warm potatoes dressed with vinegar before the mayonnaise goes near them. The order is the whole trick.',
    tags: ['side', 'lunch'],
    minutes: 35,
    servings: '6 as a side',
    uses: ['potatoes', 'mayonnaise', 'mustard', 'celery', 'onions', 'vinegar'],
    optional: ['eggs', 'chives', 'dill', 'parsley', 'radishes', 'cucumbers'],
    seasonings: ['black pepper', 'celery seed'],
    steps: [
      'Boil waxy potatoes whole, then cut them while they are still warm — they absorb dressing that cold ones reject.',
      'Pour vinegar over them straight away, with salt, and let them sit ten minutes.',
      'Fold in mayonnaise, mustard, sliced celery and a little grated onion, then taste: it usually wants more vinegar than you think.',
      'Best after an hour in the fridge, and still best warm.',
    ],
  },

  // moosewood cookbook, p. 54
  {
    id: 'multi-bean-salad',
    title: 'Multi-bean salad',
    blurb:
      'Three tins, one onion, a sharp sweet dressing. Improves for days in the fridge and travels well.',
    tags: ['side', 'lunch'],
    minutes: 15,
    servings: '6 as a side',
    uses: [
      'canned-beans',
      'chickpeas',
      'onions',
      'vinegar',
      'honey',
      'parsley',
    ],
    optional: [
      'dry-beans',
      'bell-peppers',
      'celery',
      'mustard',
      'sun-dried-tomatoes',
      'feta',
    ],
    seasonings: ['black pepper', 'bay leaf', 'olive oil'],
    steps: [
      'Drain and rinse the beans well — the liquid in the tin is what makes a bean salad taste like a tin.',
      'Whisk vinegar, honey, mustard and oil with plenty of salt and pepper.',
      'Pour it over the beans with a lot of thinly sliced onion and chopped parsley, and leave it an hour before eating.',
      'Rinsing the sliced onion under cold water takes the raw edge off when the onion is a hot one.',
    ],
  },
  // moosewood cookbook, p. 60
  {
    id: 'italian-antipasto',
    title: 'Italian antipasto',
    blurb:
      'Fried eggplant, peppers and chickpeas dressed while hot with garlic and vinegar, then eaten cold out of the bowl.',
    tags: ['side', 'lunch'],
    minutes: 40,
    servings: '6 as a side',
    uses: ['eggplants', 'bell-peppers', 'chickpeas', 'garlic', 'vinegar'],
    optional: [
      'tomatoes',
      'mozzarella',
      'oregano',
      'basil',
      'sun-dried-tomatoes',
      'bread',
      'onions',
      'parsley',
    ],
    seasonings: ['olive oil', 'red pepper flakes', 'black pepper'],
    steps: [
      'Fry the eggplant in oil until it is properly soft and browned; undercooked eggplant tastes of sponge.',
      'Char the peppers in the same pan, then stir in the garlic, chickpeas and a good glug of vinegar while everything is still hot.',
      'Tip it all into a bowl with oregano, salt and pepper. This is a cold dish that has to be dressed warm.',
      'Mozzarella or sun-dried tomatoes if you have them, bread always.',
    ],
  },

  // moosewood cookbook — the green-tomato page
  {
    id: 'green-tomato-chutney',
    title: 'Green tomato chutney',
    blurb:
      'The end-of-season recipe: hard green tomatoes, vinegar, sugar and ginger cooked down to a jam.',
    tags: ['sauce'],
    minutes: 60,
    servings: '1 jar',
    uses: ['tomatoes', 'onions', 'sugar', 'vinegar', 'ginger'],
    optional: [
      'jalapeno-peppers',
      'mustard',
      'garlic',
      'honey',
      'bell-peppers',
    ],
    seasonings: ['cumin', 'cinnamon', 'black pepper'],
    steps: [
      'Chop green tomatoes and onions roughly — no need to be neat, it all collapses.',
      'Simmer everything with the vinegar, sugar, grated ginger and spices for about an hour, until a spoon dragged across the bottom leaves a line.',
      'Bottle hot into clean jars. It keeps for months and gets sharper as it sits.',
      'Use it on cheese, on eggs, and on anything that needs cutting through.',
    ],
  },

  // moosewood cookbook — named for a regular; olives dropped
  {
    id: 'cauliflower-marranca',
    title: 'Cauliflower Marranca',
    blurb:
      'Cauliflower browned hard in a lot of garlic and oil, then tossed with fried breadcrumbs and mozzarella.',
    tags: ['side', 'dinner'],
    minutes: 30,
    servings: '4 as a side',
    uses: ['cauliflower', 'garlic', 'bread', 'mozzarella'],
    optional: ['parsley', 'lemon', 'parmesan', 'tomatoes', 'onions'],
    seasonings: ['olive oil', 'black pepper', 'red pepper flakes'],
    steps: [
      'Break the cauliflower into small florets and brown them in a wide pan with more oil than feels reasonable — they should go nutty and dark at the edges.',
      'Turn the heat down, add a lot of sliced garlic, and cook two minutes more.',
      'Tear bread into crumbs, fry them crisp in the same pan, and toss everything with the mozzarella and parsley.',
      'Lemon at the end to cut the fat. It is a side dish that quietly becomes dinner.',
    ],
  },

  // moosewood cookbook, p. 45 — the dinner-crepe page
  {
    id: 'crepes',
    title: 'Crepes',
    blurb:
      'Thin pancakes for whatever is left over — reheated ratatouille, spinach and cheese, or just lemon and honey.',
    tags: ['breakfast', 'dinner'],
    minutes: 35,
    servings: '4 people',
    uses: ['flour', 'eggs', 'milk', 'butter'],
    optional: [
      'cheese',
      'spinach',
      'tomatoes',
      'eggplants',
      'zucchini',
      'honey',
      'lemon',
    ],
    seasonings: ['nutmeg'],
    steps: [
      'Whisk a cup of flour with two eggs, a pinch of salt and enough milk to make thin cream, then let it stand half an hour so the flour hydrates.',
      'Cook them one at a time in a buttered pan, swirling the batter out to the edges. The first one is always a sacrifice.',
      'Fill with leftovers: ratatouille reheated and drained, spinach wilted with cheese, or lemon and honey.',
      'Roll and eat immediately. Crepes wait for nobody.',
    ],
  },

  // ------------------------------------------------------------ bon appétit
  // Recipes from bonappetit.com/recipes — the site's popular-recipes page, read
  // off each dish's own structured data (name, ingredient list, yield), then
  // written here as adaptations in our own words under the magazine's name for
  // the dish. The source page sits in the comment above each entry.
  //
  // The list page linked 119 recipe pages. Every one was fetched; 28 are here
  // (twenty in the main block, eight in the second pass at the end). The rest
  // mostly name something the pantry deliberately cannot say (anchovy, pancetta,
  // yeast, chocolate, shellfish, lamb, sausage) or are pure bread and dessert.
  //
  // Same admission rule as the Blue Zones and Moosewood imports above: the
  // **main** ingredient has to be one the pantry can already say, and the whole
  // dish has to be cookable with what we stock — no new pantry ids were added
  // for this section either. What that cost, dish by dish: yogurt becomes
  // mayonnaise (chili crisp chicken, green goddess), cream becomes milk
  // (primavera, pumpkin pasta), hominy becomes corn (pozole), limes are lemons
  // (som tam, pozole), fish sauce becomes soy (som tam, lettuce wraps), turkey
  // stands in for ground beef (pumpkin chili), and Old Bay is just the spices we
  // already have. The anchovy, pancetta, olive, mussel, salmon, yeast and
  // chocolate pages were left alone — we cannot cook them and should not
  // pretend to.
  // bonappetit.com/recipe/pasta-primavera
  {
    id: 'pasta-primavera',
    title: 'Perfect pasta primavera',
    blurb:
      'The clear-out-the-garden pasta: every vegetable blanched in one pot, then tossed with milk, parmesan and lemon.',
    tags: ['dinner'],
    minutes: 40,
    servings: '4 people',
    uses: [
      'pasta',
      'zucchini',
      'asparagus',
      'broccoli',
      'peas',
      'garlic',
      'onions',
      'parmesan',
    ],
    optional: ['basil', 'lemon', 'butter', 'milk', 'tomatoes'],
    seasonings: ['olive oil', 'red pepper flakes', 'black pepper', 'salt'],
    steps: [
      'Boil a big pot of water and salt it hard — every vegetable and the pasta are cooked in it, one after another, so it earns the salt.',
      'Cut the zucchini and asparagus small enough to eat in one bite, and blanch them with the broccoli and peas for two or three minutes. Lift them out and keep the water for the pasta.',
      'Soften the onion and garlic gently in oil in a wide pan, add a splash of milk and let it reduce, then melt the parmesan in off the heat.',
      'Drain the pasta, tip it in with the vegetables and toss hard with butter and lemon. Basil last so it stays green.',
    ],
  },

  // bonappetit.com/recipe/creamy-pumpkin-pasta
  // bon appétit — heavy cream becomes milk
  {
    id: 'creamy-pumpkin-pasta',
    title: 'Creamy pumpkin pasta',
    blurb:
      'The fastest use for a pumpkin you have already roasted: purée, milk, a lot of lemon zest, rigatoni.',
    tags: ['dinner'],
    minutes: 25,
    servings: '4 people',
    uses: ['pasta', 'pumpkins', 'onions', 'garlic', 'parmesan', 'milk'],
    optional: ['lemon', 'butter', 'basil', 'sage'],
    seasonings: ['red pepper flakes', 'olive oil', 'black pepper', 'salt'],
    steps: [
      'Cook the pasta in well-salted water and keep a mugful of it before you drain.',
      'Soften the onion and rather too much garlic in oil until they are sweet, then add a heaped spoon of red pepper flakes and the pumpkin purée and let it fry rather than merely heat through.',
      'Loosen with milk, melt in the parmesan and add a lot of lemon zest, thinning with the pasta water until the sauce coats rather than clings.',
      'Toss with the pasta and eat with more parmesan. Sage fried in butter is the upgrade.',
    ],
  },

  // bonappetit.com/recipe/pasta-with-creamy-no-cook-corn-sauce
  // bon appétit — orecchiette with fresh corn alfredo
  {
    id: 'orecchiette-corn-alfredo',
    title: 'Orecchiette with fresh corn alfredo',
    blurb:
      'No cream and almost no cooking: grated raw corn and butter make the sauce by themselves.',
    tags: ['dinner'],
    minutes: 30,
    servings: '4 people',
    uses: ['pasta', 'corn', 'butter', 'garlic', 'parmesan', 'basil'],
    optional: ['jalapeno-peppers', 'lemon', 'chives', 'milk'],
    seasonings: ['black pepper', 'olive oil', 'salt'],
    steps: [
      'Cut the kernels off four cobs and grate half of them on the coarse side of a box grater until they give up their milk.',
      'Melt butter with grated garlic and a sliced chile in a pan wide enough for the pasta, add all the corn, and cook just until it is hot — three minutes, no longer.',
      'Cook the orecchiette, tip it into the corn with a little pasta water, and beat in the parmesan off the heat until the sauce turns glossy. The grated corn is what thickens it.',
      'Finish with torn basil and a squeeze of lemon, and do not let it boil once the cheese is in.',
    ],
  },

  // bonappetit.com/recipe/pasta-with-no-cook-fresh-tomato-sauce
  // bon appétit — pasta with fresh tomato sauce, no-cook
  {
    id: 'no-cook-tomato-pasta',
    title: 'Pasta with fresh tomato sauce',
    blurb:
      'The sauce is never cooked: the softest, most overripe tomatoes sit with garlic, vinegar and basil while the water boils.',
    tags: ['dinner', 'lunch'],
    minutes: 25,
    servings: '4 people',
    uses: ['tomatoes', 'pasta', 'garlic', 'parmesan', 'butter', 'vinegar'],
    optional: ['basil', 'lemon', 'mozzarella'],
    seasonings: ['red pepper flakes', 'olive oil', 'black pepper', 'salt'],
    steps: [
      'Chop the tomatoes you would not put on a plate — split, collapsing, too ripe — into a bowl with grated garlic, a spoon of vinegar, torn basil, salt and more oil than feels right.',
      'Leave them twenty minutes. They turn soupy and sweet, and that is the sauce; there is nothing else to do to it.',
      'Cook long pasta in well-salted water, drain it, and toss it hot in the bowl with the butter and parmesan so both melt into the tomatoes.',
      'It should be loose, almost wet. Oil and a squeeze of lemon if it looks tight.',
    ],
  },

  // bonappetit.com/recipe/classic-pasta-alla-norma
  // bon appétit — pasta alla norma
  {
    id: 'pasta-alla-norma',
    title: 'Pasta alla norma',
    blurb:
      'Fried aubergine and tomato with no apology: the Sicilian answer to a glut of both in the same week.',
    tags: ['dinner'],
    minutes: 45,
    servings: '4 people',
    uses: ['pasta', 'eggplants', 'tomatoes', 'garlic', 'oregano', 'parmesan'],
    optional: ['basil', 'mozzarella', 'tomato-sauce', 'vinegar'],
    seasonings: ['olive oil', 'red pepper flakes', 'black pepper', 'salt'],
    steps: [
      'Cube the aubergine, salt it in a colander for twenty minutes, then fry it in plenty of oil until each cube is dark on two sides. This is the dish; do not hurry it or crowd the pan.',
      'Lift the aubergine out and cook sliced garlic with the tomatoes, oregano and a pinch of chile in the same pan until jammy, twenty minutes.',
      'Boil the pasta, then fold it through the sauce with most of the aubergine and a splash of the water.',
      'Serve the rest of the aubergine on top with shaved parmesan and torn basil. A spoon of vinegar at the end sharpens it if the tomatoes were sweet.',
    ],
  },

  // bonappetit.com/recipe/best-mashed-potatoes
  // bon appétit — BA's best mashed potatoes
  {
    id: 'bas-best-mashed-potatoes',
    title: "BA's best mashed potatoes",
    blurb:
      'Milk steeped with garlic and rosemary, butter beaten in before any liquid. This is the one that goes wrong if you rush the order.',
    tags: ['side', 'dinner'],
    minutes: 50,
    servings: '6-8 people',
    uses: ['potatoes', 'milk', 'butter', 'garlic'],
    optional: ['parmesan', 'chives', 'thyme'],
    seasonings: ['rosemary', 'black pepper', 'salt'],
    steps: [
      'Boil the potatoes whole and only just covered in salted water, fifteen to twenty minutes after they come back up, until a knife slides in without resistance. Drain and let the steam off them.',
      'While they boil, heat the milk with a halved head of garlic and a few rosemary sprigs and keep it under a simmer so it takes the flavour; fish the aromatics out.',
      'Rice or mash them while they are still steaming hot, then beat in cold butter in pieces before any liquid. Butter first is what keeps them from going gluey.',
      'Add the warm milk a little at a time until they are looser than feels right — they stiffen as they stand. Salt at the end, and taste twice.',
    ],
  },

  // bonappetit.com/recipe/spiced-brown-butter-tomatoes
  // bon appétit — spiced brown butter tomatoes
  {
    id: 'spiced-brown-butter-tomatoes',
    title: 'Spiced brown butter tomatoes',
    blurb:
      'Thick slices of the biggest tomato under butter browned with whole spices. Fifteen minutes, and it eats like a restaurant side.',
    tags: ['side', 'lunch'],
    minutes: 15,
    servings: '4 as a side',
    uses: ['tomatoes', 'butter'],
    optional: ['bread', 'basil', 'feta', 'mint'],
    seasonings: [
      'cumin',
      'coriander seed',
      'fennel seed',
      'mustard seed',
      'red pepper flakes',
      'salt',
      'black pepper',
    ],
    steps: [
      'Slice the tomatoes thick, salt them on a rack and leave them ten minutes, so the water runs off instead of flooding the plate.',
      'Brown a stick of butter in a small pan with whole cumin, coriander, fennel or mustard seeds. Pull it off the heat the moment the seeds smell toasted — thirty seconds from burnt.',
      'Pour it over the tomatoes while it is still spitting, and add a pinch of chile.',
      'Put bread underneath to catch what runs. That is the whole point of the dish.',
    ],
  },

  // bonappetit.com/recipe/quick-pickled-onions
  // bon appétit — quick-pickled red onions
  {
    id: 'quick-pickled-red-onions',
    title: 'Quick-pickled red onions',
    blurb:
      'A quarter of an hour in hot vinegar turns a red onion into the sharp thing every taco, sandwich and salad was missing.',
    tags: ['sauce', 'side'],
    minutes: 15,
    servings: 'a jar',
    uses: ['onions', 'vinegar', 'sugar'],
    optional: ['jalapeno-peppers', 'cilantro-coriander', 'garlic', 'dill'],
    seasonings: ['salt', 'black pepper'],
    steps: [
      'Slice a red onion thinner than feels necessary and pack it into a jar. A mandoline is worth it here.',
      'Warm half a cup of vinegar with a spoon of sugar and a good pinch of salt until both dissolve, then pour it over the onion while it is hot.',
      'It is usable in fifteen minutes and good for a fortnight in the fridge, getting sharper the whole time.',
      'Push a sliced chile or a few sprigs of dill into the jar if it looks boring; both are improvements.',
    ],
  },

  // bonappetit.com/recipe/fricoed-brussels-sprouts
  // bon appétit — frico'ed brussels sprouts
  {
    id: 'fricoed-brussels-sprouts',
    title: "Frico'ed Brussels sprouts",
    blurb:
      'Sprouts roasted cut-side down, then buried in parmesan that melts into one crisp sheet around them.',
    tags: ['side', 'dinner'],
    minutes: 40,
    servings: '4 as a side',
    uses: ['brussels-sprouts', 'parmesan'],
    optional: ['lemon', 'garlic', 'bread'],
    seasonings: ['olive oil', 'black pepper', 'salt', 'red pepper flakes'],
    steps: [
      'Halve the sprouts and lay them cut-side down on an oiled tray with space between them. Crowded sprouts steam, and steamed sprouts are the reason people say they hate them.',
      'Roast hot, 220°C, until the cut faces are properly dark, twenty minutes or so.',
      'Scatter a thick layer of grated parmesan over the tray so the shreds touch and join, and put it back in until it has melted and set into a sheet.',
      'Break the sheet up with a spatula and eat the crisp bits first, with lemon over everything.',
    ],
  },

  // bonappetit.com/recipe/tiny-tomato-galettes
  // bon appétit — tiny tomato galettes; the mayonnaise base is theirs, not ours
  {
    id: 'tiny-tomato-galettes',
    title: 'Tiny tomato galettes',
    blurb:
      'Individual free-form tarts: cold butter pastry, a garlicky mayonnaise floor, and one thick slice of tomato on top of each.',
    tags: ['lunch', 'snack'],
    minutes: 60,
    servings: '6 small tarts',
    uses: [
      'flour',
      'butter',
      'tomatoes',
      'garlic',
      'parmesan',
      'mayonnaise',
      'eggs',
    ],
    optional: ['basil', 'chives', 'dill', 'parsley', 'vinegar'],
    seasonings: ['black pepper', 'salt', 'sugar'],
    steps: [
      'Cut cold butter into flour with a pinch of salt and sugar until the pieces are the size of peas, add iced water a spoon at a time, and press it into a disc. Rest it an hour in the fridge.',
      'Roll out and cut circles. Spread each with mayonnaise beaten with grated garlic and parmesan — it waterproofs the pastry and is the reason these do not go soggy.',
      'Sit a thick, salted slice of tomato in the middle, fold the edges up around it, and brush the pastry with beaten egg.',
      'Bake at 200°C for half an hour, until properly brown, and let them cool a little before eating or the tomato will take the roof of your mouth off.',
    ],
  },

  // bonappetit.com/recipe/cheddar-biscuits-with-old-bay
  // bon appétit — cheddar biscuits with Old Bay; the Old Bay is our own spices
  {
    id: 'cheddar-biscuits',
    title: 'Cheddar biscuits',
    blurb:
      'Sharp cheddar, cold butter and more black pepper than you expect: the biscuit half of a soup dinner.',
    tags: ['side', 'breakfast'],
    minutes: 40,
    servings: '8 biscuits',
    uses: ['flour', 'butter', 'cheddar', 'milk', 'parsley'],
    optional: ['eggs', 'chives', 'garlic', 'mustard'],
    seasonings: [
      'baking powder',
      'baking soda',
      'salt',
      'black pepper',
      'garlic powder',
      'paprika',
      'celery salt',
    ],
    steps: [
      'Rub cold butter into flour with baking powder, baking soda, a little sugar, salt, garlic powder and a lot of black pepper until it looks like coarse sand with a few flat pieces of butter still in it.',
      'Stir in grated sharp cheddar and chopped parsley, then milk — just enough to bring it together, and handle it as little as you can bear.',
      'Pat it an inch thick, cut rounds with a glass, and set them touching on the tray so they climb rather than spread.',
      'Brush with milk or beaten egg and bake at 220°C for eighteen minutes. Eat them warm; they are half the biscuit they were the next day.',
    ],
  },

  // bonappetit.com/recipe/pumpkin-enchiladas
  // bon appétit — pumpkin enchiladas with black beans
  {
    id: 'pumpkin-enchiladas',
    title: 'Pumpkin enchiladas with black beans',
    blurb:
      'A spiced pumpkin-and-black-bean filling rolled in tortillas under cheddar. The answer to an embarrassing count of frozen pumpkin.',
    tags: ['dinner'],
    minutes: 45,
    servings: '4 people',
    uses: [
      'pumpkins',
      'canned-beans',
      'tortillas',
      'cheddar',
      'onions',
      'garlic',
      'tomato-sauce',
    ],
    optional: [
      'bell-peppers',
      'cilantro-coriander',
      'jalapeno-peppers',
      'lemon',
      'cheese',
      'avocado',
    ],
    seasonings: [
      'chili powder',
      'cumin',
      'smoked paprika',
      'hot sauce',
      'olive oil',
      'salt',
    ],
    steps: [
      'Fry chopped onion, pepper and garlic in oil, add a heaped spoon of chili powder and cumin, then the pumpkin purée and a splash of water. Cook until it thickens and darkens — raw pumpkin tastes of nothing.',
      'Fold in two tins of rinsed black beans, half the cheese and a lot of cilantro, and taste for heat. Add hot sauce until it is nearly too much; the tortillas will mute it.',
      'Warm the tortillas so they fold without cracking, fill and roll them, and pack them into a dish with a little sauce underneath.',
      'Spoon tomato sauce over, scatter the rest of the cheese, and bake at 200°C until it bubbles at the edges, about twenty minutes.',
    ],
  },

  // bonappetit.com/recipe/toasted-orzo-chicken-soup
  // bon appétit — toasted orzo chicken soup
  {
    id: 'toasted-orzo-chicken-soup',
    title: 'Toasted orzo chicken soup',
    blurb:
      'Orzo fried in butter until half the grains are golden before the broth goes in. That is the whole trick, and it is a good one.',
    tags: ['dinner', 'lunch'],
    minutes: 45,
    servings: '4-6 people',
    uses: ['chicken', 'broth', 'orzo', 'butter', 'lemon', 'spinach', 'ginger'],
    optional: ['carrots', 'celery', 'onions', 'kale', 'parmesan', 'chives'],
    seasonings: [
      'fennel seed',
      'cardamom',
      'cloves',
      'black pepper',
      'olive oil',
      'salt',
    ],
    steps: [
      'Season chicken thighs hard with salt, pepper and crushed fennel seed, and brown them in oil in a heavy pot. Take them out while they are still raw in the middle; they finish in the broth.',
      'Melt butter in the same pot and fry the orzo, stirring, until half the grains have gone golden. This is where the soup gets its flavour, so do not walk away.',
      'Add grated ginger, the broth and the chicken, and simmer twenty minutes. Pull the chicken out, shred it, put it back.',
      'Wilt the spinach in, then finish with lemon zest and juice off the heat. The lemon is not optional — without it the soup tastes like nothing.',
    ],
  },

  // bonappetit.com/recipe/posole-verde-with-chicken
  // bon appétit — chicken pozole verde; hominy becomes corn
  {
    id: 'chicken-pozole-verde',
    title: 'Chicken pozole verde',
    blurb:
      'Tomatillos, green chiles and a whole chicken simmered until the broth is sharp and green. Hominy if you have it, corn if you do not.',
    tags: ['dinner'],
    minutes: 105,
    servings: '6 people',
    uses: [
      'chicken',
      'tomatillos',
      'jalapeno-peppers',
      'bell-peppers',
      'onions',
      'garlic',
      'cilantro-coriander',
      'corn',
      'broth',
    ],
    optional: [
      'lemon',
      'oregano',
      'avocado',
      'cabbage',
      'radishes',
      'tortillas',
      'cheese',
    ],
    seasonings: [
      'coriander',
      'cumin',
      'oregano',
      'olive oil',
      'salt',
      'black pepper',
    ],
    steps: [
      'Brown a jointed chicken with onion and garlic in oil, then cover it with broth and simmer gently for forty minutes. You want a broth worth eating on its own.',
      'Char the chiles and tomatillos in a dry pan until blistered and black in patches, then blend them with a big handful of cilantro and a little of the broth until smooth.',
      'Stir the green purée into the pot and simmer another half hour. Add the corn for the last ten minutes.',
      'Serve with shredded cabbage, radish, lime and tortillas, and let people build their own bowl. Pozole is a table, not a plate.',
    ],
  },

  // bonappetit.com/recipe/watermelon-som-tam
  // bon appétit — watermelon som tam; fish sauce becomes soy
  {
    id: 'watermelon-som-tam',
    title: 'Watermelon som tam',
    blurb:
      'Watermelon standing in for green papaya in a pounded Thai salad — sour, hot and salty, and cold from the fridge.',
    tags: ['side', 'lunch', 'snack'],
    minutes: 15,
    servings: '4 as a side',
    uses: [
      'watermelons',
      'peanuts',
      'sugar',
      'lemon',
      'jalapeno-peppers',
      'mint',
      'cilantro-coriander',
      'soy-sauce',
    ],
    optional: ['cabbage', 'cucumbers', 'beans', 'garlic', 'rice'],
    seasonings: ['salt'],
    steps: [
      'Pound a sliced chile with sugar and a pinch of salt in a mortar — or mash it in the bottom of a bowl with the end of a wooden spoon — until it is a rough paste.',
      'Add the peanuts and crush them coarsely, then squeeze in lime juice and stir in soy sauce. Taste it: sour, hot, salty, a little sweet, in that order.',
      'Fold in chunks of cold watermelon and torn mint and cilantro at the last moment, so it stays crisp and does not weep.',
      'Eat it immediately. This is not a salad that waits for anything.',
    ],
  },

  // bonappetit.com/recipe/chili-crisp-yogurt-chicken
  // bon appétit — chili crisp yogurt chicken; yogurt becomes mayonnaise
  {
    id: 'chili-crisp-chicken',
    title: 'Chili crisp chicken',
    blurb:
      'Chicken thighs under a spiced mayonnaise crust, with a sharp cabbage slaw and rice. Five minutes of work, forty in the oven.',
    tags: ['dinner'],
    minutes: 45,
    servings: '4 people',
    uses: [
      'chicken',
      'rice',
      'cabbage',
      'onions',
      'cilantro-coriander',
      'lemon',
      'mayonnaise',
    ],
    optional: ['jalapeno-peppers', 'cucumbers', 'mint', 'garlic'],
    seasonings: [
      'chili flakes',
      'smoked paprika',
      'sugar',
      'salt',
      'black pepper',
      'olive oil',
    ],
    steps: [
      'Beat mayonnaise with crushed red pepper, smoked paprika and salt, and smear it over the thighs, working it under the skin if there is any. Salt them again on top.',
      'Roast at 220°C for thirty-five minutes, until the coating has gone dark in patches. It should look a little overcooked; that is the crust.',
      'While they cook, shred the cabbage and onion as thin as you can and dress them with lemon juice, a pinch of sugar and salt. It should be sharp enough to argue with the chicken.',
      'Serve over rice with the slaw and a lot of cilantro. The slaw is there to cut the fat, so do not make it timid.',
    ],
  },

  // bonappetit.com/recipe/spicy-chicken-lettuce-wraps
  // bon appétit — spicy chicken lettuce wraps
  {
    id: 'spicy-chicken-lettuce-wraps',
    title: 'Spicy chicken lettuce wraps',
    blurb:
      'Twenty minutes from fridge to table: minced chicken with soy and chile, spooned into lettuce leaves and eaten with your hands.',
    tags: ['dinner', 'lunch'],
    minutes: 20,
    servings: '2 people',
    uses: [
      'chicken',
      'lettuce',
      'garlic',
      'soy-sauce',
      'sugar',
      'vinegar',
      'jalapeno-peppers',
    ],
    optional: [
      'mint',
      'cilantro-coriander',
      'onions',
      'rice',
      'peanuts',
      'ginger',
    ],
    seasonings: ['hot sauce', 'vegetable oil', 'salt'],
    steps: [
      'Stir soy sauce, sugar, vinegar and hot sauce together in a cup first. This comes together fast and there is no time to measure once the pan is hot.',
      'Brown the minced chicken in a very hot pan and leave it alone in patches, so it goes crusty rather than grey.',
      'Add garlic, ginger and chopped chile, then the sauce, and let it reduce until it clings to the meat instead of pooling.',
      'Spoon into double lettuce leaves with mint, cilantro and peanuts. Double leaves, because one always splits.',
    ],
  },

  // bonappetit.com/recipe/green-goddess-harvest-salad
  // bon appétit — green goddess harvest salad
  {
    id: 'green-goddess-harvest-salad',
    title: 'Green goddess harvest salad',
    blurb:
      'Roast sweet potato and tofu, shredded kale, and a herb mayonnaise thick enough to coat everything it touches.',
    tags: ['lunch', 'dinner'],
    minutes: 40,
    servings: '4 people',
    uses: [
      'sweet-potatoes',
      'tofu',
      'kale',
      'mayonnaise',
      'lemon',
      'parsley',
      'dill',
      'peanuts',
    ],
    optional: ['basil', 'cilantro-coriander', 'garlic', 'chives', 'bread'],
    seasonings: [
      'soy sauce',
      'garlic powder',
      'olive oil',
      'salt',
      'black pepper',
    ],
    steps: [
      'Toss sweet potato and tofu cubes separately with oil, soy sauce and garlic powder, and roast at 220°C until the edges are dark. The tofu takes longer than you expect to crisp, so give it the top of the oven.',
      'Blitz or hand-chop the herbs with mayonnaise, lemon zest and juice, and enough water to make a dressing that pours slowly.',
      'Massage the shredded kale with a pinch of salt and a spoon of the dressing for a minute, until it softens and darkens.',
      'Layer kale, sweet potato, tofu and peanuts, and pour the rest of the dressing over. Undressed, it survives to lunch the next day.',
    ],
  },

  // bonappetit.com/recipe/sheet-pan-chicken-souvlaki
  // bon appétit — sheet-pan chicken souvlaki; olives dropped
  {
    id: 'sheet-pan-chicken-souvlaki',
    title: 'Sheet-pan chicken souvlaki',
    blurb:
      'Chicken and chickpeas roasted on one tray with oregano and lemon, then finished with raw tomato and feta.',
    tags: ['dinner'],
    minutes: 40,
    servings: '4 people',
    uses: [
      'chicken',
      'chickpeas',
      'tomatoes',
      'onions',
      'garlic',
      'oregano',
      'lemon',
      'feta',
      'bread',
    ],
    optional: ['parsley', 'cucumbers', 'lettuce', 'mint', 'cheese'],
    seasonings: [
      'cumin',
      'smoked paprika',
      'sugar',
      'olive oil',
      'salt',
      'black pepper',
    ],
    steps: [
      'Marinate chicken pieces for twenty minutes in grated garlic, oregano, lemon juice, oil and a pinch of sugar. Longer is better, but twenty minutes is enough.',
      'Spread the chicken and a drained tin of chickpeas on a hot tray with sliced onion, dust with cumin and paprika, and roast at 220°C for twenty-five minutes.',
      'Do not stir it. The chickpeas need to sit still long enough to go crisp at the edges.',
      'Out of the oven, throw on chopped raw tomato, feta, parsley and more lemon, and eat with bread.',
    ],
  },

  // bonappetit.com/recipe/weeknight-pumpkin-chili
  // bon appétit — pumpkin chili; ground beef becomes turkey
  {
    id: 'pumpkin-chili',
    title: 'Pumpkin chili',
    blurb:
      'Pumpkin purée thickens a chili in half an hour instead of two, and the beans and turkey do the rest.',
    tags: ['dinner'],
    minutes: 40,
    servings: '4 people',
    uses: [
      'pumpkins',
      'canned-beans',
      'turkey',
      'onions',
      'garlic',
      'jalapeno-peppers',
      'broth',
    ],
    optional: [
      'bell-peppers',
      'corn',
      'cheddar',
      'cheese',
      'lemon',
      'avocado',
      'rice',
      'bread',
    ],
    seasonings: [
      'smoked paprika',
      'cumin',
      'chili powder',
      'worcestershire sauce',
      'olive oil',
      'salt',
      'black pepper',
    ],
    steps: [
      'Brown the turkey hard in a dry hot pot — dark crusty patches, not steamed mince — then lift it out.',
      'Cook onion, chile and garlic in the fat, add smoked paprika and cumin, then the pumpkin purée, and let it fry until it smells toasted rather than raw.',
      'Put the meat back with two tins of beans and enough broth to loosen, and simmer twenty minutes. Pumpkin thickens fast; add broth if it stands up in the spoon.',
      'Taste for salt and heat, and serve with cheddar, more chile, and something cold if you have it.',
    ],
  },

  // --------------------------------------------------- bon appétit, second pass
  // The same 119-page read, held back the first time: eight dishes that needed
  // only a swap this section already makes (cream or sour cream becomes milk,
  // yogurt becomes mayonnaise, condensed milk becomes milk and sugar) or none at
  // all. Kept as a second block rather than sorted into the first so it stays
  // obvious which dishes were picked on the second look.
  // bonappetit.com/recipe/basically-spaghetti-pomodoro
  // bon appétit — spaghetti with pomodoro sauce
  {
    id: 'spaghetti-pomodoro',
    title: 'Spaghetti with pomodoro sauce',
    blurb:
      'Four unpeeled garlic cloves and a tin of tomatoes: the sauce that takes exactly as long as the pasta does.',
    tags: ['dinner'],
    minutes: 25,
    servings: '4 people',
    uses: ['pasta', 'tomatoes', 'garlic', 'parmesan'],
    optional: ['tomato-sauce', 'butter', 'basil', 'vinegar'],
    seasonings: ['olive oil', 'red pepper flakes', 'salt', 'black pepper'],
    steps: [
      'Put a tin of whole tomatoes in a wide pan with four unpeeled garlic cloves, a good glug of oil and a pinch of chile, and set it over a lively heat.',
      'Cook the spaghetti in hard-salted water while the sauce reduces, then lift the pasta straight into the pan with a mugful of its water.',
      'Crush the tomatoes with a spoon and the garlic with the back of it — whole tomatoes and whole cloves are what keep it from tasting stewed.',
      'Take the pan off the heat before the parmesan and a knob of butter go in, and finish with torn basil. Nothing else belongs in it.',
    ],
  },

  // bonappetit.com/recipe/spaghetti-with-kale
  {
    id: 'spaghetti-with-kale',
    title: 'Spaghetti with kale and garlic',
    blurb:
      'A whole bunch of kale cooked until it is sweet and slippery, with five cloves of garlic and too much black pepper.',
    tags: ['dinner', 'lunch'],
    minutes: 25,
    servings: '4 people',
    uses: ['pasta', 'kale', 'garlic', 'parmesan'],
    optional: ['lemon', 'butter', 'bread', 'chives'],
    seasonings: ['olive oil', 'red pepper flakes', 'salt', 'black pepper'],
    steps: [
      'Strip the kale off its ribs, tear it into palm-sized pieces, and blanch it in the pasta water for four minutes before the spaghetti goes in.',
      'Squeeze it roughly dry and fry it in plenty of oil with five smashed cloves of garlic, letting the edges crisp and the garlic go gold but not brown.',
      'Cook the spaghetti, then toss it in the kale pan with pasta water until the oil and water come together into something that coats.',
      'Off the heat, add parmesan and a squeeze of lemon, and more black pepper than you would think.',
    ],
  },

  // bonappetit.com/recipe/creamy-lemon-zucchini-pasta
  // bon appétit — heavy cream becomes milk
  {
    id: 'creamy-lemon-zucchini-pasta',
    title: 'Creamy lemon zucchini pasta',
    blurb:
      'Four grated zucchini melt down into their own sauce; milk and lemon turn them into something that does not taste of courgette at all.',
    tags: ['dinner'],
    minutes: 30,
    servings: '4 people',
    uses: ['pasta', 'zucchini', 'garlic', 'milk', 'parmesan', 'lemon'],
    optional: ['shallots', 'basil', 'mint', 'butter'],
    seasonings: ['olive oil', 'red pepper flakes', 'salt', 'black pepper'],
    steps: [
      'Grate the zucchini coarsely, salt it in a colander for ten minutes, then squeeze it hard in a clean cloth — the water it gives up is what would thin the sauce.',
      'Soften a shallot and four sliced cloves of garlic in oil, add the zucchini and cook it over a high heat until it collapses and starts to catch.',
      'Add the milk and let it bubble down, then melt in the parmesan with a lot of lemon zest and juice, loosening with pasta water.',
      'Toss with long pasta and torn basil or mint. It should be sharper than seems sensible.',
    ],
  },

  // bonappetit.com/recipe/spicy-ranch-chicken
  // bon appétit — yogurt becomes mayonnaise
  {
    id: 'spicy-ranch-chicken',
    title: 'Spicy ranch chicken',
    blurb:
      'Ranch dressing used as a marinade — mayonnaise, lemon, dill and hot sauce — then grilled until the coating blisters.',
    tags: ['dinner'],
    minutes: 35,
    servings: '4 people',
    uses: ['chicken', 'mayonnaise', 'lemon', 'dill'],
    optional: ['chives', 'garlic', 'mustard'],
    seasonings: [
      'hot sauce',
      'garlic powder',
      'onion powder',
      'sugar',
      'black pepper',
      'salt',
      'vegetable oil',
    ],
    steps: [
      'Stir mayonnaise with the zest and juice of a lemon, a lot of dried dill, garlic and onion powder, hot sauce, a pinch of sugar and plenty of pepper.',
      'Coat thin-sliced breasts and leave them half an hour — long enough for the salt and acid to do something, short enough for a weeknight.',
      'Grill or griddle them hard on both sides until the edges blacken in places and the coating has set; a thin breast takes four or five minutes a side.',
      'Rest them a moment, then scatter chives and more dill over and eat with whatever is in the fridge.',
    ],
  },

  // bonappetit.com/recipe/easy-to-love-chicken-thighs-and-couscous
  {
    id: 'chicken-thighs-pearl-couscous',
    title: 'Grilled chicken thighs with pearl couscous',
    blurb:
      'Sweet-sour grilled thighs on pearl couscous with raw corn and halved cherry tomatoes — the marinade works while the grill heats.',
    tags: ['dinner'],
    minutes: 40,
    servings: '4 people',
    uses: ['chicken', 'couscous', 'corn', 'tomatoes', 'vinegar', 'lemon'],
    optional: ['basil', 'feta', 'onions', 'sugar'],
    seasonings: [
      'paprika',
      'garlic powder',
      'onion powder',
      'olive oil',
      'salt',
      'black pepper',
    ],
    steps: [
      'Whisk vinegar with a spoon of sugar, salt, onion and garlic powder and paprika, loosen it with oil, and pour it over the thighs for twenty minutes.',
      'Cook the pearl couscous like pasta in salted water, drain it, and spread it out to cool so the grains stay separate instead of clumping.',
      'Grill the thighs over a high heat, brushing with the marinade early and then leaving them alone so the outside caramelises rather than steams.',
      'Toss the cooled couscous with corn cut raw off the cob, halved cherry tomatoes, basil and lemon, and sit the sliced chicken on top. Feta if you have it.',
    ],
  },

  // bonappetit.com/recipe/make-ahead-mashed-potatoes
  // bon appétit — sour cream and cream become milk
  {
    id: 'make-ahead-mashed-potatoes',
    title: 'Make-ahead mashed potatoes',
    blurb:
      'Mashed two hours before anyone sits down and held warm in a low oven — the potatoes that let you get on with the rest of the dinner.',
    tags: ['side', 'dinner'],
    minutes: 75,
    servings: '8 people',
    uses: ['potatoes', 'butter', 'milk'],
    optional: ['cream-cheese', 'parmesan', 'chives', 'garlic', 'thyme'],
    seasonings: ['salt', 'black pepper'],
    steps: [
      'Boil Yukon Golds whole in salted water until a knife goes in cleanly, then drain and let them steam dry for a minute — wet potatoes turn to glue.',
      'Rice them into a warm bowl and beat in soft butter first, then hot milk a little at a time, stopping while they are still looser than you want them to end up.',
      'Taste hard for salt, smooth the surface, and keep them covered in a low oven — 120°C — for up to two hours.',
      'Stir before serving and loosen with more hot milk if they have tightened. Cream cheese beaten in at the start is what makes them survive the wait.',
    ],
  },

  // bonappetit.com/recipe/whole-lemon-bars
  // bon appétit — condensed milk becomes milk and sugar
  {
    id: 'whole-lemon-bars',
    title: 'Whole lemon bars',
    blurb:
      'The lemon goes in whole — peel, pith and all — so the filling is properly bitter on a short, sandy crust.',
    tags: ['snack'],
    minutes: 60,
    servings: '16 squares',
    uses: ['flour', 'butter', 'eggs', 'lemon', 'sugar', 'milk'],
    seasonings: ['vanilla', 'baking powder', 'salt'],
    steps: [
      'Rub cold butter into flour with sugar, a pinch of salt and baking powder until it looks like sand, press it flat into a lined tin, and bake at 180°C for twenty minutes until the edges colour.',
      'Blitz two whole lemons — skin and all — with sugar, then beat in the yolks, milk and a spoon of flour. The pith is the point; do not trim it away.',
      'Pour the filling onto the hot base and bake another twenty minutes, until set at the edges and still loose in the middle.',
      'Cool it completely before cutting, and dust with sugar. Warm, it will not hold a square.',
    ],
  },

  // bonappetit.com/recipe/pumpkin-cheesecake-muffins
  // bon appétit — no swap; the pumpkin seeds on top are dropped
  {
    id: 'pumpkin-cheesecake-muffins',
    title: 'Pumpkin cheesecake muffins',
    blurb:
      'A spoonful of sweetened cream cheese sinks into each pumpkin muffin and comes back out as a cheesecake core.',
    tags: ['breakfast', 'snack'],
    minutes: 45,
    servings: '12 muffins',
    uses: [
      'flour',
      'pumpkins',
      'cream-cheese',
      'eggs',
      'butter',
      'milk',
      'sugar',
    ],
    seasonings: [
      'cinnamon',
      'nutmeg',
      'ginger',
      'cloves',
      'baking powder',
      'baking soda',
      'vanilla',
      'salt',
      'olive oil',
    ],
    steps: [
      'Beat cream cheese with a spoon of sugar, a spoon of flour and a little vanilla until it is soft enough to drop from a spoon.',
      'Whisk the dry things — flour, baking powder and soda, salt, and a heavy hand with cinnamon, nutmeg, ginger and cloves — and separately beat the pumpkin, sugar, eggs, melted butter, oil and milk.',
      'Fold them together until just combined, fill the cases two-thirds full, and push a spoonful of the cream cheese into the middle of each.',
      'Bake at 180°C for twenty-five minutes, until a skewer in the cake part comes out clean. Cool in the tin five minutes or the cheese will tear.',
    ],
  },

  // ---------------------------------------------------------- garden gluts
  // The garden does not give you a balanced menu; it gives you four kilos of
  // one thing and then something else. So this block came from bonappetit.com
  // the other way round: its **search** page, one query per crop that arrives
  // in a glut — bok choy, tomatoes, cabbage, cucumbers, green beans, spinach,
  // zucchini, squash, radishes — because "what do I do with all this" is the
  // question the site is actually answering, and its own relevance order is a
  // better shortlist than anything we would invent.
  //
  // Nine searches, 101 recipe pages fetched and read (each one's `@type:
  // Recipe` block, same as above), 26 written. A search page returns about a
  // dozen recipes and most of them are a glut recipe in name only — pork, fish,
  // pancetta, mushrooms, artichokes, or a slab of something we do not stock.
  //
  // Same admission rule as every section here: no new pantry ids, the crop has
  // to be ours, and anything the pantry cannot say is either swapped out loud
  // (ricotta → cream cheese, yogurt → mayonnaise, sour cream → milk, almond
  // butter → peanut butter, miso and oyster sauce → soy, bacon → turkey bacon,
  // maple → honey, lime → lemon, pita → bread) or left off the dish and said
  // so. Two crops are shallower than the rest: cucumbers gave two worth having
  // — the rest repeat the cucumber salads already here — and bok choy gave
  // three, though not the three the search ranks first: its top two results are
  // a garlic-and-ginger stir-fry we already have as `bok-choy-stir-fry`.

  // bok choy — bonappetit.com/search?q=bok+choy (12 results, 3 here)
  // bonappetit.com/recipe/epi-syn-grilled-baby-bok-choy-with-miso-butter-51227010
  // bon appétit — miso becomes soy sauce and a pinch of sugar, so the butter is
  // sharp rather than savoury; the lemon is what keeps it from tasting flat.
  {
    id: 'grilled-bok-choy-soy-butter',
    title: 'Grilled bok choy with soy butter',
    blurb:
      'Charred cut-side down, then finished with butter mashed with soy and lemon.',
    tags: ['side', 'dinner'],
    minutes: 20,
    servings: '4 as a side',
    uses: ['bok-choy', 'butter', 'lemon', 'soy-sauce'],
    optional: ['rice', 'garlic'],
    seasonings: ['olive oil', 'sugar', 'salt', 'black pepper'],
    steps: [
      'Mash soft butter with soy sauce, a pinch of sugar and the lemon juice until it is a loose paste. Taste it: it should be too salty on its own.',
      'Halve the heads lengthways through the core so they hold together, rinse the grit out from between the leaves, and dry them or they will steam instead of char.',
      'Lay them cut-side down in a hot pan or on the grill and leave them alone for four minutes, until the face is properly dark.',
      'Turn, add a spoonful of water and a lid for a minute to cook the stems through, then take them off the heat and melt the soy butter over them.',
    ],
  },

  // bonappetit.com/recipe/epi-syn-baby-bok-choy-with-yam-and-ginger-379212
  // bon appétit — the mirin is optional on the source page and stays optional;
  // scallions are shallots and the lime is a lemon.
  {
    id: 'bok-choy-sweet-potato-ginger',
    title: 'Baby bok choy with sweet potato and ginger',
    blurb:
      'Sweet potato fried until it caramelises, then bok choy wilted in on top.',
    tags: ['dinner', 'side'],
    minutes: 25,
    servings: '4 as a side',
    uses: ['bok-choy', 'sweet-potatoes', 'ginger', 'soy-sauce'],
    optional: ['shallots', 'lemon', 'rice'],
    seasonings: ['sesame oil', 'mirin', 'salt'],
    steps: [
      'Dice the sweet potato half an inch across so it cooks through before it burns, and fry it in a wide pan until the edges are brown and a knife goes in easily.',
      'Push it to one side, add the ginger and the white parts of a scallion, and let them catch for thirty seconds.',
      'Add the bok choy halved lengthways with a splash of water and a lid for two minutes, so the stems soften and the leaves only just collapse.',
      'Season with soy and a little mirin if you have it, and finish with lemon juice off the heat.',
    ],
  },

  // bonappetit.com/recipe/epi-syn-provencal-bok-choy-354198
  // bon appétit — the olives are dropped (nothing in the pantry is an olive) and
  // the orange zest becomes lemon; what is left is a tomato braise.
  {
    id: 'provencal-bok-choy',
    title: 'Provençal bok choy',
    blurb:
      'Bok choy braised with tomatoes, garlic and thyme until the stems go sweet.',
    tags: ['side', 'dinner'],
    minutes: 25,
    servings: '4',
    uses: ['bok-choy', 'tomatoes', 'garlic', 'thyme'],
    optional: ['parsley', 'lemon', 'bread'],
    seasonings: ['olive oil', 'salt', 'black pepper'],
    steps: [
      'Quarter the heads through the core, and cut the tomatoes in halves if they are small, chunks if they are big.',
      'Soften the garlic in a good amount of oil without letting it colour, then add the tomatoes and thyme and let them break down for ten minutes.',
      'Add the bok choy cut-side down with a pinch of salt, cover, and braise eight minutes — tender stems, just-collapsed leaves.',
      'Finish with lemon and a lot of parsley, and put bread on the table for the juice.',
    ],
  },

  // tomatoes — bonappetit.com/search?q=tomatoes (11 results, 3 here)
  // bonappetit.com/recipe/tomato-salad-with-basil-vinaigrette-recipe
  // bon appétit — burrata becomes fresh mozzarella; rice vinegar is the vinegar.
  {
    id: 'tomato-salad-basil-vinaigrette',
    title: 'Tomato salad with basil vinaigrette',
    blurb: 'Half the basil blitzed into a green vinaigrette, half left whole.',
    tags: ['side', 'lunch'],
    minutes: 15,
    servings: '4',
    uses: ['tomatoes', 'basil', 'mozzarella', 'vinegar'],
    optional: ['garlic', 'bread'],
    seasonings: ['olive oil', 'salt', 'black pepper'],
    steps: [
      'Salt the tomato wedges in a colander for ten minutes and keep what runs off — that liquid goes in the dressing.',
      'Blitz a packed cup of basil with oil, vinegar and a spoon of the tomato water until it pours. Do not over-blend it or it turns brown.',
      'Spread the dressing on the plate first, then the tomatoes, then the torn mozzarella on top.',
      'Whole basil leaves, more oil and pepper at the end. Bread underneath is not optional here.',
    ],
  },

  // bonappetit.com/recipe/fancy-and-beautiful-tomato-salad
  // bon appétit — pita chips become torn bread fried until it crunches.
  {
    id: 'fancy-tomato-salad',
    title: 'Fancy tomato salad',
    blurb: 'Every tomato you have, with feta, honey, za’atar and fried bread.',
    tags: ['side', 'lunch'],
    minutes: 25,
    servings: '6',
    uses: [
      'tomatoes',
      'lemon',
      'garlic',
      'feta',
      'bread',
      'honey',
      'basil',
      'mint',
    ],
    seasonings: ['za’atar', 'olive oil', 'salt', 'black pepper'],
    steps: [
      'Cut the big tomatoes in rough chunks and the cherries in half, salt them in a bowl, and leave them while you do everything else.',
      'Rub the inside of the bowl with a cut garlic clove, then tear bread and fry it in oil until crisp and golden. That is the pita chip, and it is better.',
      'Whisk lemon juice with honey and oil and pour it over the tomatoes with a heavy spoon of za’atar.',
      'Fold the bread in at the last moment so it stays crunchy, crumble the feta over, and scatter basil and mint.',
    ],
  },

  // bonappetit.com/recipe/ginger-tomato-bruschetta
  // bon appétit — cherry tomatoes dressed with ginger and sesame instead of
  // garlic and basil. No swap; the scallion is optional.
  {
    id: 'ginger-tomato-bruschetta',
    title: 'Gingery tomato bruschetta',
    blurb: 'Cherry tomatoes with ginger, sesame and soy on grilled bread.',
    tags: ['lunch', 'snack'],
    minutes: 20,
    servings: '4',
    uses: [
      'tomatoes',
      'ginger',
      'bread',
      'garlic',
      'vinegar',
      'soy-sauce',
      'sugar',
    ],
    optional: ['basil', 'shallots'],
    seasonings: ['sesame oil', 'olive oil', 'flaky salt'],
    steps: [
      'Quarter the cherry tomatoes over the bowl so the juice goes in, and salt them with a pinch of sugar.',
      'Grate the ginger finely on a microplane and stir it in with vinegar, soy, a few drops of sesame oil and a spoon of olive oil.',
      'Toast thick slices of bread hard, rub each one once with a cut garlic clove, and spoon the tomatoes on just before they go to the table.',
      'Flaky salt on top, torn basil if there is any. The bread should still be warm enough to soften under the juice.',
    ],
  },

  // cabbage — bonappetit.com/search?q=cabbage (11 results, 3 here)
  // bonappetit.com/recipe/miracle-cabbage-stir-fry
  // bon appétit — ten minutes, four ingredients. The Chinkiang vinegar is just
  // vinegar; the dried chile is a seasoning we do not ask anyone to own.
  {
    id: 'miracle-cabbage-stir-fry',
    title: 'Miracle cabbage stir-fry',
    blurb: 'Half a cabbage, ten minutes, one pan, and vinegar at the end.',
    tags: ['side', 'lunch', 'dinner'],
    minutes: 10,
    servings: '2 people',
    uses: ['cabbage', 'sugar', 'vinegar'],
    optional: ['rice', 'peanuts'],
    seasonings: ['vegetable oil', 'dried chile', 'salt'],
    steps: [
      'Core half a cabbage and cut it into long strips an inch or two wide, separating the leaves with your hands — the pieces should be big enough to still have bite.',
      'Get a wide pan properly hot with a couple of spoons of oil and a broken dried chile, then add the cabbage and do not stir it for a minute; you want scorch, not steam.',
      'Salt it, add the sugar, and keep tossing for three or four minutes until the edges are translucent and browned in places.',
      'Vinegar off the heat, straight into the pan, and serve it immediately. It goes limp if it waits.',
    ],
  },

  // bonappetit.com/recipe/epi-syn-braised-savoy-cabbage-387200
  // bon appétit — the white wine is a seasoning here, and water stands in for
  // the broth when that is what is in the fridge.
  {
    id: 'braised-savoy-cabbage',
    title: 'Braised savoy cabbage',
    blurb:
      'Cabbage braised in wine and broth over a dice of carrot, onion and celery.',
    tags: ['side', 'dinner'],
    minutes: 45,
    servings: '4',
    uses: ['cabbage', 'carrots', 'onions', 'celery', 'garlic', 'broth'],
    optional: ['butter', 'bread'],
    seasonings: [
      'white wine',
      'bay leaf',
      'thyme',
      'olive oil',
      'salt',
      'black pepper',
    ],
    steps: [
      'Cut the cabbage into fat wedges and keep the core in; it holds them together in the pan.',
      'Soften the diced carrot, onion and celery slowly in oil for ten minutes with a bay leaf and thyme, until they are sweet rather than browned.',
      'Add the garlic, then the cabbage and the wine, and let the wine bubble away before adding the broth.',
      'Cover and braise twenty minutes, then uncover for the last five to concentrate what is left. It should be wet, not swimming.',
    ],
  },

  // bonappetit.com/recipe/maple-bacon-cabbage-wedges
  // bon appétit — bacon is turkey bacon and the maple syrup is honey; the wedges
  // themselves are exactly the source's.
  {
    id: 'cabbage-wedges-bacon-honey',
    title: 'Cabbage wedges with bacon and honey',
    blurb: 'Roasted wedges under a warm bacon, mustard and honey dressing.',
    tags: ['side', 'dinner'],
    minutes: 45,
    servings: '6',
    uses: [
      'cabbage',
      'turkey-bacon',
      'shallots',
      'butter',
      'vinegar',
      'mustard',
      'honey',
    ],
    optional: ['bread', 'parmesan'],
    seasonings: ['thyme', 'olive oil', 'salt', 'black pepper'],
    steps: [
      'Cut the cabbage into thick wedges through the core, oil and salt them, and roast at 220°C cut-side down for twenty-five minutes, until the outer leaves are charred.',
      'Render the chopped bacon in a pan, then soften the shallot and thyme in the fat with the butter.',
      'Add vinegar, honey and mustard and let it come together into a dressing thick enough to coat a spoon.',
      'Spoon it over the wedges straight from the oven, so it soaks into the charred leaves instead of sitting on top.',
    ],
  },

  // cucumbers — bonappetit.com/search?q=cucumbers (11 results, 2 here)
  // bonappetit.com/recipe/spicy-lightly-pickled-cucumbers
  // bon appétit — no swap. The rest of the search is cucumber salads we already
  // have (`cucumber-dill-salad`, `smashed-cucumber-salad`, `cucumber-and-feta-salad`).
  {
    id: 'spicy-pickled-cucumbers',
    title: 'Spicy lightly pickled cucumbers',
    blurb:
      'Salted, sugared and soured for as long as it takes to lay the table.',
    tags: ['side', 'snack'],
    minutes: 15,
    servings: '8 as a side',
    uses: ['cucumbers', 'vinegar', 'sugar', 'dill', 'lemon'],
    optional: ['garlic', 'onions'],
    seasonings: ['red pepper flakes', 'salt'],
    steps: [
      'Cut the cucumbers into long spears, toss them with the salt and sugar, and leave them in a colander for ten minutes — they give up a shocking amount of water.',
      'Shake them dry, then dress with vinegar, lemon juice and as much crushed red pepper as you dare.',
      'Fold through a lot of chopped dill and eat within the hour. They keep overnight, but they stop being crisp.',
    ],
  },

  // bonappetit.com/recipe/epi-syn-cucumber-dill-salad-51238020
  // bon appétit — whole-grain mustard and honey instead of the usual vinegar and
  // sugar, and the cucumber peeled into ribbons rather than sliced.
  {
    id: 'cucumber-ribbons-mustard-dill',
    title: 'Cucumber ribbons with mustard and dill',
    blurb:
      'Peeled into ribbons so the mustard and honey dressing gets everywhere.',
    tags: ['side'],
    minutes: 20,
    servings: '4',
    uses: ['cucumbers', 'onions', 'mustard', 'honey', 'vinegar', 'dill'],
    seasonings: ['salt', 'black pepper'],
    steps: [
      'Run a vegetable peeler down the cucumber lengthways to make long ribbons, stopping when you reach the watery seed core.',
      'Slice the red onion as thin as you can and rinse it under cold water, so it sharpens the salad without overwhelming it.',
      'Whisk the mustard, honey, vinegar and a good pinch of salt into a dressing thick enough to cling, then fold in the ribbons and the dill.',
      'Rest it ten minutes before serving — the cucumber softens and the dressing thins out enough to coat again.',
    ],
  },

  // green beans — bonappetit.com/search?q=green+beans (11 results, 3 here)
  // bonappetit.com/recipe/epi-syn-easy-green-beans
  // bon appétit — no swap, four ingredients, one of them garlic.
  {
    id: 'garlicky-green-beans',
    title: 'Garlicky green beans',
    blurb:
      'Blistered in a hot pan with a handful of garlic, and no water at all.',
    tags: ['side'],
    minutes: 15,
    servings: '4',
    uses: ['beans', 'garlic'],
    optional: ['lemon', 'parmesan'],
    seasonings: ['olive oil', 'salt', 'black pepper'],
    steps: [
      'Dry the beans properly after rinsing them. Wet beans steam, and steaming is the one thing this recipe does not want.',
      'Get the pan hot with oil and a good pinch of salt, add the beans, and shake rather than stir for four minutes until they are blistered in patches.',
      'Add the garlic and toss for another minute — it should go gold, not brown, or it turns bitter.',
      'Off the heat, grind pepper over, and add lemon or parmesan only if the beans were not the point.',
    ],
  },

  // bonappetit.com/recipe/epi-syn-dry-stir-fried-green-beans
  // bon appétit — the Sichuan version: no sauce, no water, sugar and a bird's eye
  // chile. MSG optional on the source page and optional here.
  {
    id: 'dry-stir-fried-green-beans',
    title: 'Dry stir-fried green beans',
    blurb:
      'Blistered until wrinkled, then garlic, green onion and a pinch of sugar.',
    tags: ['side', 'dinner'],
    minutes: 15,
    servings: '2 people',
    uses: ['beans', 'garlic', 'onions', 'sugar'],
    optional: ['rice', 'peanuts'],
    seasonings: ['vegetable oil', 'chile', 'salt', 'MSG'],
    steps: [
      'Trim the beans and leave them whole. Pat them dry and put them in a hot pan with more oil than feels reasonable.',
      'Toss them for five or six minutes until the skins are wrinkled and darkened, then lift them out and pour off most of the oil.',
      'Add the garlic, green onion and chile to the pan for thirty seconds, then the beans back with salt and the sugar.',
      'Toss once more over the heat and eat while the outsides are still crisp.',
    ],
  },

  // bonappetit.com/recipe/green-beans-with-almond-butter-sauce
  // bon appétit — almond butter becomes peanut butter and the sliced almonds
  // become peanuts, which the garden already grows.
  {
    id: 'green-beans-peanut-sauce',
    title: 'Green beans with peanut sauce',
    blurb: 'Boiled beans under a peanut butter, soy and vinegar sauce.',
    tags: ['side', 'dinner'],
    minutes: 20,
    servings: '4',
    uses: [
      'beans',
      'garlic',
      'soy-sauce',
      'sugar',
      'vinegar',
      'peanut-butter',
      'peanuts',
    ],
    optional: ['rice', 'tofu', 'jalapeno-peppers'],
    seasonings: ['vegetable oil', 'salt'],
    steps: [
      'Boil the beans in well-salted water for four minutes, until just tender, and drain them without shocking — this sauce likes them warm.',
      'Whisk the peanut butter with soy, sugar, vinegar and enough warm water to make it pourable. It seizes before it loosens; keep going.',
      'Warm the sauce gently with the chopped garlic in a little oil, but do not let it boil or it splits.',
      'Pour over the beans, scatter toasted peanuts on top, and eat warm.',
    ],
  },

  // spinach — bonappetit.com/search?q=spinach (11 results, 3 here)
  // bonappetit.com/recipe/buttered-spinach-with-vinegar
  // bon appétit — no swap; the water left on the leaves after washing is the only
  // liquid the dish gets.
  {
    id: 'buttered-spinach-vinegar',
    title: 'Buttered spinach with vinegar',
    blurb:
      'Four bunches wilted in their own washing water, then butter and vinegar.',
    tags: ['side'],
    minutes: 10,
    servings: '4',
    uses: ['spinach', 'butter', 'vinegar'],
    optional: ['garlic', 'parmesan'],
    seasonings: ['salt', 'black pepper'],
    steps: [
      'Wash the spinach and leave the water clinging to it — do not dry it. That water is what cooks it.',
      'Put it in a wide, hot pan in batches with a pinch of salt, turning with tongs until each addition has collapsed before you add the next.',
      'Tip it into a colander and press out the bitter water, then return it to the pan with the butter.',
      'Finish with red wine vinegar off the heat — enough that you can smell it — and a lot of black pepper.',
    ],
  },

  // bonappetit.com/recipe/epi-syn-spinach-gnocchi-51262540
  // bon appétit — ricotta becomes cream cheese: it has the same body and just
  // enough tang, where milk-based cheese would slacken the dough.
  {
    id: 'spinach-gnocchi',
    title: 'Spinach gnocchi',
    blurb: 'A spinach-and-cheese dough rolled into logs and boiled.',
    tags: ['dinner'],
    minutes: 40,
    servings: '40 gnocchi',
    uses: ['spinach', 'cream-cheese', 'parmesan', 'eggs', 'flour'],
    optional: ['butter', 'sage', 'garlic'],
    seasonings: ['salt', 'black pepper', 'nutmeg'],
    steps: [
      'Cook the spinach, squeeze it out in a towel until it is as dry as you can get it, and chop it fine. Water is what makes gnocchi disintegrate.',
      'Mash the cream cheese with the parmesan, the yolk, the spinach and a lot of pepper, then add flour a spoon at a time until the dough just stops sticking to your hands.',
      'Roll it into ropes as thick as your finger, cut them into inch lengths, and roll each one over the back of a fork if you want the ridges.',
      'Boil in salted water — they are done about thirty seconds after they float — and finish in butter with sage or garlic.',
    ],
  },

  // bonappetit.com/recipe/spinach-yogurt-dip-with-sizzled-mint
  // bon appétit — yogurt becomes mayonnaise (the house rule for dips) and the
  // walnuts become peanuts.
  {
    id: 'spinach-dip-sizzled-mint',
    title: 'Spinach dip with sizzled mint',
    blurb: 'A green, sharp dip with dried mint poured over it hot.',
    tags: ['snack', 'side'],
    minutes: 20,
    servings: '4',
    uses: [
      'spinach',
      'mayonnaise',
      'peanuts',
      'onions',
      'garlic',
      'mint',
      'lemon',
    ],
    optional: ['cucumbers', 'bread', 'jalapeno-peppers'],
    seasonings: ['dried mint', 'olive oil', 'salt', 'black pepper'],
    steps: [
      'Wilt the spinach hard in a dry pan, then squeeze it out and chop it roughly — you want a coarse green rubble, not a purée.',
      'Toast the peanuts in a dry pan until they smell nutty and chop them coarsely.',
      'Stir the spinach and peanuts through the mayonnaise with lemon juice, salt and pepper. It should be looser than you think: it firms up chilled.',
      'Sizzle sliced garlic, chopped onion and a spoon of dried mint in hot oil for thirty seconds and pour it over the top of the dip while it is still spitting.',
    ],
  },

  // zucchini — bonappetit.com/search?q=zucchini (12 results, 3 here)
  // bonappetit.com/recipe/zucchini-butter
  // bon appétit — no swap. An hour on the hob turns five zucchini into a jar.
  {
    id: 'zucchini-butter',
    title: 'Zucchini butter',
    blurb:
      'A glut cooked down with garlic and lemon into a jar that keeps a week.',
    tags: ['sauce', 'side'],
    minutes: 60,
    servings: '3 cups',
    uses: ['zucchini', 'garlic', 'lemon', 'butter'],
    optional: ['bread', 'parmesan', 'pasta'],
    seasonings: ['olive oil', 'salt', 'black pepper'],
    steps: [
      'Grate the zucchini on the big holes, salt it in a colander, and leave it twenty minutes. Squeeze handfuls out — the less water now, the faster this goes.',
      'Cook it slowly in a wide pan with plenty of oil, stirring every few minutes, for forty minutes. It will look like far too much, then collapse.',
      'When it is dark, soft and no longer wet, add the garlic and cook two more minutes, then the lemon juice and the butter.',
      'Taste for salt and lemon and put it in a jar. On toast, under an egg, or stirred through pasta with parmesan.',
    ],
  },

  // bonappetit.com/recipe/epi-syn-pasta-with-no-cook-zucchini-sauce
  // bon appétit — no swap; the cream cheese is already in the source (it is what
  // makes a raw sauce cling) and the butter is the finishing knob.
  {
    id: 'pasta-no-cook-zucchini-sauce',
    title: 'Pasta with no-cook zucchini sauce',
    blurb:
      'Raw grated zucchini left with garlic and lemon until it turns into a sauce.',
    tags: ['dinner', 'lunch'],
    minutes: 45,
    servings: '4 people',
    uses: [
      'zucchini',
      'garlic',
      'basil',
      'lemon',
      'pasta',
      'cream-cheese',
      'butter',
      'parmesan',
    ],
    optional: ['mozzarella', 'peas'],
    seasonings: ['olive oil', 'red pepper flakes', 'salt', 'black pepper'],
    steps: [
      'Grate the zucchini, salt it, and leave it half an hour in a colander. Then press it — but keep a little of the liquid, it is the body of the sauce.',
      'Stir the grated zucchini with grated garlic, lemon zest and juice, chopped basil, a lot of oil and the pepper flakes, and leave it to sit while the water boils.',
      'Cook the pasta and save a mug of water. Off the heat, beat the cream cheese and butter into the zucchini until it goes creamy rather than grainy.',
      'Toss the pasta through with parmesan and enough pasta water to loosen it, and serve it warm, not hot.',
    ],
  },

  // bonappetit.com/recipe/epi-syn-zucchini-risotto
  // bon appétit — the grated zucchini goes in at the end so it stays green; the
  // wine is a seasoning, and mint at the table is what makes it taste of summer.
  {
    id: 'zucchini-risotto',
    title: 'Zucchini risotto',
    blurb: 'Plain risotto with grated zucchini stirred in at the end.',
    tags: ['dinner'],
    minutes: 50,
    servings: '4',
    uses: [
      'zucchini',
      'rice',
      'broth',
      'shallots',
      'parmesan',
      'butter',
      'lemon',
      'mint',
    ],
    optional: ['garlic', 'peas'],
    seasonings: ['white wine', 'olive oil', 'salt', 'black pepper'],
    steps: [
      'Soften the shallot in oil, add the rice, and toast it until the grains are translucent at the edges and click against the pan.',
      'Add the wine if you have it and let it disappear, then broth a ladle at a time, stirring, for about eighteen minutes.',
      'When the rice is nearly there, stir in the grated zucchini. It needs five minutes, no more, or it goes khaki.',
      'Off the heat, beat in the butter, parmesan and lemon juice, cover for two minutes, then serve with torn mint on top.',
    ],
  },

  // squash — bonappetit.com/search?q=squash (12 results, 3 here)
  // bonappetit.com/recipe/epi-syn-yellow-squash-casserole
  // bon appétit — sour cream becomes milk (thickened with the flour already in
  // the recipe), and yellow squash is the same summer squash in a different coat
  // of paint, so it is ticked as `zucchini`.
  {
    id: 'yellow-squash-casserole',
    title: 'Yellow squash casserole',
    blurb:
      'Four pounds of summer squash under a breadcrumb crust — church-picnic food.',
    tags: ['dinner', 'side'],
    minutes: 65,
    servings: '8 people',
    uses: [
      'zucchini',
      'onions',
      'bell-peppers',
      'butter',
      'bread',
      'flour',
      'broth',
      'milk',
    ],
    optional: ['cheddar', 'parmesan', 'garlic'],
    seasonings: ['salt', 'black pepper', 'vegetable oil'],
    steps: [
      'Slice the squash thin, salt it, and cook it down with the onion and peppers in a little oil until it has collapsed and most of the water is gone. Drain it hard.',
      'Make a loose white sauce with the butter, flour and milk, then loosen it with the broth — it should be the texture of thick cream, not paste.',
      'Fold the squash through with half the breadcrumbs, check the salt, and spread it in a baking dish.',
      'Top with the rest of the breadcrumbs and butter, and bake at 180°C for thirty minutes until the top is brown and the middle bubbles.',
    ],
  },

  // bonappetit.com/recipe/twice-roasted-squash-with-vanilla-maple-and-chile
  // bon appétit — maple syrup becomes honey; Fresno chiles become jalapeños, and
  // the sesame seeds are a seasoning rather than a trip to the shop.
  {
    id: 'twice-roasted-squash',
    title: 'Twice-roasted squash with honey and chile',
    blurb: 'Roasted hard, glazed with honey and vanilla, then roasted again.',
    tags: ['side', 'dinner'],
    minutes: 60,
    servings: '8',
    uses: ['winter-squash', 'honey'],
    optional: ['jalapeno-peppers', 'peanuts', 'rice'],
    seasonings: ['vanilla', 'sesame seeds', 'olive oil', 'salt'],
    steps: [
      'Cut the squash into wedges — no need to peel kabocha — and roast them at 230°C in oil and salt for twenty minutes until the edges are browned.',
      'Warm the honey with the vanilla and a splash of water until it is a thin glaze.',
      'Brush the hot wedges with the glaze and put them back in for another ten minutes; they should go dark and sticky at the tips.',
      'Scatter thin slices of chile and toasted sesame over them while they are still hot, and serve them warm rather than piping.',
    ],
  },

  // bonappetit.com/recipe/butternut-squash-coffee-cake
  // bon appétit — no swap; the butternut is grated into the batter rather than
  // puréed, so the crumb stays loose and the top crackles.
  {
    id: 'butternut-squash-coffee-cake',
    title: 'Butternut squash coffee cake',
    blurb: 'Grated butternut in a spiced crumb cake with a streusel lid.',
    tags: ['breakfast', 'snack'],
    minutes: 80,
    servings: '12 squares',
    uses: ['winter-squash', 'flour', 'sugar', 'butter', 'eggs'],
    optional: ['cream-cheese', 'milk', 'pumpkins'],
    seasonings: [
      'pumpkin pie spice',
      'cinnamon',
      'vanilla',
      'baking powder',
      'vegetable oil',
      'salt',
    ],
    steps: [
      'Rub cold butter into flour, sugar, salt and a spoon of pumpkin pie spice until it clumps, and put the streusel in the fridge while you make the batter.',
      'Beat the eggs with the sugar until pale, then stream in the oil, add the grated squash and vanilla, and fold in the flour and baking powder.',
      'Spread the batter in a lined tin, break the streusel over the top in lumps rather than an even layer, and bake at 175°C for about an hour.',
      'A skewer should come out with a crumb or two on it. Cool it in the tin — this cake is better the next day.',
    ],
  },

  // radishes — bonappetit.com/search?q=radish (11 results, 3 here)
  // bonappetit.com/recipe/radish-rainbow-salad
  // bon appétit — Piave becomes parmesan, which is the harder, saltier half of
  // the same idea.
  {
    id: 'radish-salad-rainbow',
    title: 'Radish salad with parmesan and basil',
    blurb: 'Raw radishes, lemon, basil and shaved parmesan — cold and peppery.',
    tags: ['side', 'lunch'],
    minutes: 15,
    servings: '4',
    uses: ['radishes', 'lemon', 'parmesan', 'basil'],
    optional: ['bread', 'butter', 'cucumbers'],
    seasonings: ['flaky salt', 'black pepper', 'olive oil'],
    steps: [
      'Slice the radishes as thin as you can — a mandoline if you have one, otherwise patience — and leave the small ones whole or halved.',
      'Salt them lightly and squeeze lemon over, and let them sit five minutes so they soften without losing their snap.',
      'Shave the parmesan over in big curls and tear the basil in with it.',
      'Oil, flaky salt and pepper at the table, with bread and butter on the side if this is lunch.',
    ],
  },

  // bonappetit.com/recipe/epi-syn-radishes-with-herbed-salt-and-olive-oil-56389336
  // bon appétit — no swap; the herb salt is made from the garden's own herbs and
  // keeps in a jar for the rest of the radish season.
  {
    id: 'radishes-herbed-salt',
    title: 'Radishes with herbed salt',
    blurb: 'A jar of green herb salt, a bowl of radishes and good oil.',
    tags: ['snack', 'side'],
    minutes: 15,
    servings: '8 as a snack',
    uses: ['radishes', 'garlic', 'chives', 'parsley', 'oregano', 'lemon'],
    optional: ['butter', 'bread', 'dill'],
    seasonings: ['tarragon', 'sea salt', 'peppercorns', 'olive oil'],
    steps: [
      'Chop the herbs finely and rub them into coarse salt with the garlic and lemon zest. Do it by hand or in a mortar — a machine turns it into paste.',
      'Spread the salt on a plate to dry for ten minutes while you trim and halve the radishes, cut side down for the big ones.',
      'Put the oil in a little bowl and the salt in another, and put both on the table with the radishes.',
      'Dip, crunch, repeat. The salt keeps for weeks in a jar and is the reason to grow radishes at all.',
    ],
  },

  // bonappetit.com/recipe/radish-raita
  // bon appétit — yogurt becomes mayonnaise, which is the closest thing in the
  // fridge to something thick, sour and cold; the lime is a lemon.
  {
    id: 'radish-raita',
    title: 'Radish raita',
    blurb: 'Grated radish, chile and mint in something cold and sour.',
    tags: ['side', 'snack'],
    minutes: 10,
    servings: '1½ cups',
    uses: ['radishes', 'onions', 'mint', 'lemon', 'mayonnaise'],
    optional: ['cucumbers', 'tomatoes', 'jalapeno-peppers'],
    seasonings: ['chile', 'salt', 'olive oil'],
    steps: [
      'Grate the radishes coarsely, salt them in a sieve and leave them ten minutes, then squeeze — otherwise the raita turns pink and thin.',
      'Stir them into the mayonnaise with finely chopped onion, mint, a minced green chile and a good squeeze of lemon.',
      'Taste it: it should be sharper and saltier than you think, because it is going next to something rich.',
      'Oil and a few extra gratings of radish on top, and serve it cold.',
    ],
  },

  // ------------------------------------------------- nyt cooking, by the glut
  // A second source for the same nine crops: cooking.nytimes.com searched once
  // per glut, the first page of results read, 142 dishes looked at, 26 written
  // down. Same admission rule as the two sections above — the crop has to be
  // the point of the dish, no new pantry ids, and anything the pantry cannot
  // say is either swapped out loud (maple → honey, ricotta → feta, scallions →
  // shallots, bacon → turkey bacon, walnuts → peanuts, pecorino → parmesan) or
  // dropped and noted. Anchovy keeps its place as a seasoning, the way it does
  // in the kale pesto. What was turned down was turned down for its main
  // ingredient, not for a herb: the salmon, shrimp, sausage and kielbasa
  // sheet-pans, the gochujang and miso glazes, the ramen-and-dumpling soups.
  // Cucumbers gave two: the rest of that page is `smashed-cucumber-salad` with
  // a different vinegar.

  // bok choy — cooking.nytimes.com/search?q=bok+choy (16 results read, 3 here)
  // cooking.nytimes.com/recipes/1025398-charred-bok-choy-and-cannellini-bean-salad
  // nyt cooking — maple syrup becomes honey; sesame oil and sesame seeds are
  // flavourings here, not a trip to the shop.
  {
    id: 'charred-bok-choy-white-beans',
    title: 'Charred bok choy and white beans',
    blurb:
      'Stalks charred hard, leaves after them, then beans and a sharp dressing.',
    tags: ['side', 'lunch', 'dinner'],
    minutes: 25,
    servings: '4',
    uses: ['bok-choy', 'canned-beans', 'garlic', 'ginger', 'vinegar', 'honey'],
    optional: ['cilantro-coriander', 'peanuts'],
    seasonings: [
      'sesame oil',
      'sesame seeds',
      'red-pepper flakes',
      'olive oil',
    ],
    steps: [
      'Whisk the grated ginger and garlic with the vinegar, honey, sesame oil and a good pinch of salt. Taste it — it should be sharper than you want it to be.',
      'Cut the stalks off the bok choy and slice them an inch thick. Keep the leaves separate and tear them roughly.',
      'Sear the stalks in a very hot pan, undisturbed, until the bottoms are properly charred, then toss them for a few minutes more and tip them into a bowl.',
      'Char the leaves the same way until their water has cooked off, add them to the stalks with the drained beans, and pour the dressing over while everything is still warm.',
      'Cilantro, sesame seeds and chile flakes on top, and eat it warm rather than cold.',
    ],
  },

  // cooking.nytimes.com/recipes/1023301-soy-braised-tofu-with-bok-choy
  // nyt cooking — the vegetarian stir-fry sauce becomes soy sauce, doubanjiang
  // is chile oil, and the scallions are shallots. Rice is optional: the braise
  // is the dish.
  {
    id: 'soy-braised-tofu-bok-choy',
    title: 'Soy-braised tofu with bok choy',
    blurb:
      'Tofu fried first so it holds together, then braised with peppers and greens.',
    tags: ['dinner'],
    minutes: 20,
    servings: '4',
    uses: [
      'tofu',
      'bok-choy',
      'bell-peppers',
      'shallots',
      'garlic',
      'ginger',
      'soy-sauce',
      'sugar',
    ],
    optional: ['rice', 'pasta'],
    seasonings: ['chile oil', 'cornstarch', 'neutral oil', 'black pepper'],
    steps: [
      'Slice the tofu into thick squares and fry them in a single layer until golden on both sides. Do not crowd the pan — this is what keeps them from breaking up later.',
      'Stir the soy sauce, a splash of water, the cornstarch and the sugar into a smooth slurry. It looks far too little sauce; it is not.',
      'In the same pan, sizzle the chile oil with the garlic, ginger and white parts of the shallots, then add the pepper and cook it two minutes so it softens but keeps its snap.',
      'Pour in the slurry, let it bubble, then return the tofu with the bok choy halved through the stem. Cover for a minute or two, until the greens wilt and the sauce coats everything.',
      'Scatter the green shallot tops over and serve it with rice or noodles if you are hungry.',
    ],
  },

  // cooking.nytimes.com/recipes/1025700-ginger-scallion-tofu-and-greens
  // nyt cooking — scallions become shallots (the onion family covers it) and
  // the sesame oil stays where it belongs, on the list of flavourings.
  {
    id: 'ginger-scallion-tofu-greens',
    title: 'Ginger-scallion tofu with greens',
    blurb:
      'Cold tofu under oil poured hot over ginger and scallions. Almost no cooking.',
    tags: ['dinner', 'lunch'],
    minutes: 20,
    servings: '4',
    uses: ['tofu', 'bok-choy', 'ginger', 'shallots', 'soy-sauce', 'vinegar'],
    optional: ['rice'],
    seasonings: ['sesame oil', 'sesame seeds', 'neutral oil', 'salt'],
    steps: [
      'Blanch the bok choy in salted water for two minutes, until the stems give and the leaves are bright, then run it under cold water and drain it well.',
      'Put the soy sauce, vinegar and sesame oil in a heatproof bowl with the chopped green tops of the shallots.',
      'Heat the neutral oil with the ginger and the white parts of the shallots until they sizzle and smell like a restaurant, then pour it over the bowl — carefully, it spits.',
      'Drain the tofu, tip it onto a plate, cut it into rough cubes and salt it. Pile the greens around it and spoon the oil over everything.',
      'Sesame seeds on top, and rice on the side if this is dinner rather than a first course.',
    ],
  },

  // tomatoes — cooking.nytimes.com/search?q=tomatoes (16 results read, 3 here)
  // cooking.nytimes.com/recipes/1024469-tomato-cheddar-toasts
  // nyt cooking — no swap. Four ingredients and a toaster, and the trick (the
  // cheese goes into the mayonnaise) is the whole recipe.
  {
    id: 'tomato-cheddar-toasts',
    title: 'Tomato cheddar toasts',
    blurb:
      'Cheddar stirred into mayonnaise, spread on hot toast, tomatoes on top.',
    tags: ['lunch', 'snack'],
    minutes: 10,
    servings: '4 toasts',
    uses: ['tomatoes', 'mayonnaise', 'cheddar', 'bread'],
    seasonings: ['salt', 'black pepper'],
    steps: [
      'Slice the tomatoes and lay them on a plate with salt on them, so they give up their juice before they meet the toast.',
      'Grate the cheddar finely and stir it into the mayonnaise with a pinch of salt. It should look like a thick, sharp cream.',
      'Toast the bread, and spread the cheddar mayonnaise on while it is still hot enough to melt it.',
      'Tomatoes on top, more salt and pepper than you think, and eat it standing up.',
    ],
  },

  // cooking.nytimes.com/recipes/1020926-roasted-tomato-and-white-bean-stew
  // nyt cooking — no swap; the greens it suggests at the end are optional and
  // listed as such.
  {
    id: 'roasted-tomato-white-bean-stew',
    title: 'Roasted tomato and white bean stew',
    blurb:
      'Cherry tomatoes roasted to jam, then simmered with white beans and broth.',
    tags: ['dinner', 'lunch'],
    minutes: 30,
    servings: '4 to 6',
    uses: [
      'tomatoes',
      'canned-beans',
      'onions',
      'garlic',
      'broth',
      'lemon',
      'parsley',
      'thyme',
    ],
    optional: ['bread', 'kale', 'swiss-chard'],
    seasonings: ['red-pepper flakes', 'olive oil', 'flaky salt'],
    steps: [
      'Toss the tomatoes with oil, thyme and a lot of salt and roast them hot — 425°F — until they collapse and the edges go golden, twenty minutes or so.',
      'Meanwhile soften the onion in a deep pan with the garlic and chile flakes, then add the beans and broth and bring it to a simmer.',
      'Crush a spoonful of the beans against the side of the pan so the broth thickens by itself. More crushing, thicker stew.',
      'Tip the roasted tomatoes in with everything that came off them, simmer five minutes, and taste for salt.',
      'Chop the parsley with the lemon zest and put it on top, with oil and toasted bread alongside.',
    ],
  },

  // cooking.nytimes.com/recipes/1027093-tomato-basil-chicken-breasts
  // nyt cooking — the capers are dropped: they are the one thing on the page
  // the pantry cannot say, and the vinegar already does the sharpening.
  {
    id: 'chicken-tomato-basil',
    title: 'Chicken with tomato and basil',
    blurb:
      'Floured chicken cutlets, then a pan sauce of tomato, shallot and butter.',
    tags: ['dinner'],
    minutes: 30,
    servings: '2',
    uses: [
      'chicken',
      'tomatoes',
      'shallots',
      'butter',
      'flour',
      'basil',
      'vinegar',
    ],
    seasonings: ['olive oil', 'black pepper', 'salt'],
    steps: [
      'Halve the breasts horizontally so they are thin, salt them, and dust them with flour — shake off the excess or the pan goes gluey.',
      'Fry them in butter and oil, undisturbed, for four minutes a side. Move them to plates and keep whatever is left in the pan.',
      'Soften the shallots in that butter, add the tomatoes and a splash of water, and simmer until the sauce has reduced by half and the tomatoes have started to fall apart.',
      'Off the heat, stir in the vinegar and the last of the butter, and taste for salt.',
      'Spoon over the chicken and tear the basil on top at the last second. Bread or rice, for the sauce.',
    ],
  },

  // cabbage — cooking.nytimes.com/search?q=cabbage (16 results read, 3 here)
  // cooking.nytimes.com/recipes/1023053-roasted-cabbage-with-parmesan-walnuts-and-anchovies
  // nyt cooking — the walnuts become peanuts, which is the nut the garden gives
  // you; the anchovies stay, mashed into the paste, as a seasoning.
  {
    id: 'roasted-cabbage-parmesan-walnuts',
    title: 'Roasted cabbage with parmesan and peanuts',
    blurb: 'Wedges roasted with a parmesan paste stuffed between the leaves.',
    tags: ['dinner', 'side'],
    minutes: 45,
    servings: '3 to 4',
    uses: ['cabbage', 'parmesan', 'garlic', 'thyme', 'peanuts'],
    optional: ['bread', 'pasta', 'rice'],
    seasonings: ['anchovy', 'olive oil', 'black pepper', 'dill'],
    steps: [
      'Cut the cabbage into quarters through the core, then into wedges an inch and a half thick. Keep the core in — it is the only thing holding them together.',
      'Mash the parmesan, anchovies, grated garlic, thyme and pepper into the oil until it is a loose paste, then work it in between the leaves of every wedge with your fingers.',
      'Lay them flat side down on a tray, oil the tops, and roast at 450°F for twenty-five to thirty minutes, until the edges are brown and the middles give.',
      'Scatter the chopped peanuts over and give it five minutes more, so they toast rather than sit there pale.',
      'Dill and more parmesan at the table. This is a main course with bread, a side dish with a roast.',
    ],
  },

  // cooking.nytimes.com/recipes/1024002-parmesan-cabbage-soup
  // nyt cooking — no swap. The rinds are the point if you have them, and the
  // dill or cilantro goes on at the end either way.
  {
    id: 'parmesan-cabbage-soup',
    title: 'Parmesan cabbage soup',
    blurb:
      'Cabbage and rice in stock, thickened with parmesan rinds and lemon.',
    tags: ['dinner', 'lunch'],
    minutes: 55,
    servings: '4 to 6',
    uses: [
      'cabbage',
      'leeks',
      'garlic',
      'butter',
      'rice',
      'broth',
      'parmesan',
      'lemon',
    ],
    optional: ['dill', 'cilantro-coriander', 'thyme'],
    seasonings: ['red-pepper flakes', 'black pepper'],
    steps: [
      'Soften the sliced leeks in butter until they are sweet rather than browned, then the garlic and chile flakes for a minute.',
      'Add the chopped cabbage with salt and cook it ten minutes, stirring, until it has wilted and caught a little colour here and there.',
      'Add the stock, rice and thyme — and the parmesan rinds if you keep them in the freezer — and simmer, partly covered, twenty-five minutes.',
      'Fish out the thyme and the rinds, grate in the lemon zest, and stir in the grated parmesan and the dill.',
      'Lemon juice at the end, more cheese on top, and bread if the soup is dinner.',
    ],
  },

  // cooking.nytimes.com/recipes/1026314-yamitsuki-addictive-cabbage
  // nyt cooking — no swap. Taiwanese or napa cabbage is what the source asks
  // for; a green cabbage works if you salt it a little longer.
  {
    id: 'yamitsuki-cabbage',
    title: 'Yamitsuki cabbage',
    blurb: 'Salted and scrunched cabbage under a garlic and sesame dressing.',
    tags: ['side', 'snack'],
    minutes: 25,
    servings: '4 to 6',
    uses: ['cabbage', 'garlic'],
    optional: ['rice'],
    seasonings: ['sesame oil', 'sesame seeds', 'salt', 'black pepper'],
    steps: [
      'Tear the cabbage into rough squares by hand — the ragged edges take the dressing better than a knife does.',
      'Salt it heavily, scrunch it with both hands until it starts to soften, and leave it ten minutes.',
      'Rinse the salt off, drain it as dry as you can, and taste a leaf: it should be seasoned, not salty.',
      'Grate the garlic to a paste, whisk in the sesame oil, salt and pepper, and toss the cabbage through it just before the table.',
      'Sesame seeds over the top. It is best the day it is made — the garlic gets louder overnight.',
    ],
  },

  // cucumbers — cooking.nytimes.com/search?q=cucumbers (16 results read, 2 here)
  // cooking.nytimes.com/recipes/1022411-cucumber-avocado-salad
  // nyt cooking — scallions become shallots; the lemon or lime is a lemon,
  // which the pantry already treats as one ingredient.
  {
    id: 'cucumber-avocado-salad',
    title: 'Cucumber and avocado salad',
    blurb:
      'Stirred hard enough that the avocado dresses the cucumber by itself.',
    tags: ['side', 'lunch'],
    minutes: 15,
    servings: '4',
    uses: ['cucumbers', 'avocado', 'lemon', 'shallots'],
    seasonings: ['red-pepper flakes', 'salt', 'black pepper'],
    steps: [
      'Peel the cucumbers in stripes — some skin, some not — and cut them into rough chunks.',
      'Salt them in a colander for ten minutes while you deal with everything else, then shake them dry.',
      'Cube the avocado into a bowl, dress it with lemon and salt, then add the cucumber and the thinly sliced shallot.',
      'Stir it hard, but only just: you want the avocado to smear and coat the cucumber, not disappear.',
      'Taste, add more lemon and salt, and chile flakes if you like it hot.',
    ],
  },

  // cooking.nytimes.com/recipes/1015023-cucumber-salad-with-soy-ginger-and-garlic
  // nyt cooking — seasoned rice vinegar is plain vinegar plus sugar, so both are
  // listed; the scallions are shallots.
  {
    id: 'cucumber-soy-ginger-salad',
    title: 'Cucumber salad with soy and ginger',
    blurb:
      'Salted cucumber in soy, ginger and sesame. Ten minutes of waiting is the work.',
    tags: ['side'],
    minutes: 20,
    servings: '4',
    uses: [
      'cucumbers',
      'vinegar',
      'soy-sauce',
      'sugar',
      'garlic',
      'ginger',
      'shallots',
    ],
    optional: ['cilantro-coriander'],
    seasonings: ['sesame oil', 'cayenne', 'black pepper'],
    steps: [
      'Slice the cucumbers as thin as you can stand to, salt them in a colander, and leave them fifteen minutes so the dressing is not watered down.',
      'Rinse them, dry them on a towel, and put them in a bowl.',
      'Whisk the vinegar, soy, sugar, garlic, ginger and cayenne, then whisk the sesame oil in last so it emulsifies.',
      'Toss with the sliced shallots and cilantro and chill it until you are ready — it improves for the first hour and then starts to soften.',
    ],
  },

  // green beans — cooking.nytimes.com/search?q=green+beans (16 read, 3 here)
  // cooking.nytimes.com/recipes/762811983-cacio-e-pepe-green-beans
  // nyt cooking — pecorino becomes parmesan, which is the harder, saltier half
  // of the same idea, and the cheese goes on off the heat so it cannot clump.
  {
    id: 'cacio-e-pepe-green-beans',
    title: 'Cacio e pepe green beans',
    blurb:
      'Beans steamed in their own pan, then layered with cheese and black pepper.',
    tags: ['side'],
    minutes: 35,
    servings: '8 to 10',
    uses: ['beans', 'parmesan'],
    seasonings: ['black pepper', 'olive oil', 'salt'],
    steps: [
      'Get a wide pan hot with olive oil and a lot of coarsely ground pepper, and turn the trimmed beans in it until they are glossy and smell of the pepper.',
      'Add a big splash of water — a quarter cup or so — and clamp the lid on straight away. The steam is what cooks them through.',
      'Four minutes, tossing once, until they are bright and just tender and the water has all but gone.',
      'Off the heat, put half the beans on a warm plate, cover them with half the parmesan, then repeat. The heat from the beans melts the cheese; the pan would only make it stringy.',
      'More pepper, and eat them warm rather than hot.',
    ],
  },

  // cooking.nytimes.com/recipes/768249381-green-beans-with-orzo-lemon-and-feta
  // nyt cooking — no swap; toasted orzo, lemon and feta are all in the pantry.
  {
    id: 'green-beans-orzo-lemon-feta',
    title: 'Green beans with orzo, lemon and feta',
    blurb: 'Beans braised in olive oil with toasted orzo, then lemon and feta.',
    tags: ['dinner', 'lunch', 'side'],
    minutes: 50,
    servings: '4',
    uses: [
      'beans',
      'orzo',
      'onions',
      'garlic',
      'broth',
      'lemon',
      'oregano',
      'parsley',
      'feta',
    ],
    optional: ['peanuts'],
    seasonings: ['olive oil', 'black pepper'],
    steps: [
      'Toast the dry orzo in the pan until it smells nutty and has gone the colour of pale caramel, then tip it onto a plate.',
      'Soften the onion gently in a lot of oil — six tablespoons is not a typo, it is the sauce — then add the garlic for a minute.',
      'Add the beans, salt and pepper, fry them three minutes, then pour in the stock, cover, and leave them alone for ten.',
      'Stir the orzo back in and cook, covered, another fifteen to twenty minutes, until the beans are very soft and the orzo has taken the stock.',
      'Let it sit five minutes, then stir in the lemon juice, oregano and parsley and layer it up with the feta.',
    ],
  },

  // cooking.nytimes.com/recipes/1026937-marinated-green-beans
  // nyt cooking — no swap. Italian, make-ahead, and better on the second day.
  {
    id: 'marinated-green-beans',
    title: 'Marinated green beans',
    blurb: 'Blanched two minutes, then left in garlic and vinegar until cold.',
    tags: ['side'],
    minutes: 150,
    servings: '4',
    uses: ['beans', 'vinegar', 'garlic', 'basil', 'mint'],
    seasonings: ['olive oil', 'red-pepper flakes', 'salt', 'black pepper'],
    steps: [
      'Boil the beans in well-salted water for two minutes only — they should still squeak — then drain them and blot them dry.',
      'Whisk the oil with the vinegar, grated garlic, half the basil and mint, salt and chile flakes.',
      'Toss the beans in the marinade while they are still warm, so they drink it, then cover and refrigerate for at least two hours.',
      'Serve them cold or at room temperature with the rest of the herbs torn over. They keep three days and improve for one.',
    ],
  },

  // spinach — cooking.nytimes.com/search?q=spinach (16 results read, 3 here)
  // cooking.nytimes.com/recipes/1021485-one-pan-orzo-with-spinach-and-feta
  // nyt cooking — scallions become shallots; the peas and dill are optional, as
  // the source has them.
  {
    id: 'one-pan-orzo-spinach-feta',
    title: 'One-pan orzo with spinach and feta',
    blurb:
      'Spinach wilted into orzo with feta and lemon. One pan, nothing drained.',
    tags: ['dinner', 'lunch'],
    minutes: 30,
    servings: '4',
    uses: [
      'orzo',
      'spinach',
      'shallots',
      'garlic',
      'butter',
      'broth',
      'lemon',
      'feta',
    ],
    optional: ['peas', 'dill', 'parsley'],
    seasonings: ['black pepper'],
    steps: [
      'Melt the butter in a wide pan and soften most of the sliced shallots with the garlic, keeping a few green tops back for the top.',
      'Add the spinach in handfuls with salt, letting each one wilt before the next — eight cups sounds like a lot and is, for about two minutes.',
      'Pour in the stock, add the orzo and the lemon zest, cover, and simmer ten to fourteen minutes until the orzo is nearly done and the liquid is nearly gone.',
      'Stir the feta through with the peas and dill, put the lid back on for a minute, and take it off the heat.',
      'More feta, the reserved shallot tops and a grind of pepper, straight from the pan.',
    ],
  },

  // cooking.nytimes.com/recipes/1025296-spinach-gomaae
  // nyt cooking — no swap: three pantry things and a bunch of spinach.
  {
    id: 'spinach-gomaae',
    title: 'Spinach gomaae',
    blurb: 'Ground sesame, soy and sugar over spinach wilted in a colander.',
    tags: ['side', 'breakfast'],
    minutes: 15,
    servings: '4',
    uses: ['spinach', 'soy-sauce', 'sugar'],
    seasonings: ['sesame seeds', 'salt'],
    steps: [
      'Grind the toasted sesame seeds to a coarse powder — a mortar, a spice grinder, or a heavy pan on a board — and stir them with the soy and sugar into a thick dressing.',
      'Wash the spinach, leave it wet in a colander in the sink, and pour a kettle of boiling water slowly over it. That is the whole of the cooking.',
      'Squeeze it out in a clean towel, hard, then cut it into lengths and fold the dressing through.',
      'Serve it at room temperature or cold, in a small bowl, with rice or as part of a bigger spread.',
    ],
  },

  // cooking.nytimes.com/recipes/1012494-spinach-tofu-and-sesame-stir-fry
  // nyt cooking — no swap. The pita in the source's note is bread, which is
  // already in the pantry, so it is offered rather than required.
  {
    id: 'spinach-tofu-stir-fry',
    title: 'Spinach and tofu stir-fry',
    blurb:
      'Tofu browned first, then a bag of spinach wilted in after it. Fifteen minutes.',
    tags: ['dinner', 'lunch'],
    minutes: 15,
    servings: '3',
    uses: ['spinach', 'tofu', 'garlic', 'ginger', 'soy-sauce'],
    optional: ['rice', 'bread', 'pasta'],
    seasonings: ['sesame oil', 'sesame seeds', 'chile flakes'],
    steps: [
      'Cut the tofu into small dice and fry it hard in a wide pan until it is coloured on several sides — small pieces, high heat, no stirring for the first minute.',
      'Add the garlic, ginger and chile flakes and stir for a minute, then soy sauce to taste.',
      'Tip in the spinach and turn it until it has just wilted — a minute, no more, or it gives up its water and goes grey.',
      'Sesame seeds and sesame oil off the heat. Rice, noodles, or a pita split open, which is what the source suggests.',
    ],
  },

  // zucchini — cooking.nytimes.com/search?q=zucchini (16 results read, 3 here)
  // cooking.nytimes.com/recipes/9529-zucchini-with-shallots
  // nyt cooking — no swap. Franey's, from 1983, and still the fastest good thing
  // to do with a pile of small zucchini.
  {
    id: 'zucchini-shallots-crumbs',
    title: 'Zucchini with shallots and crumbs',
    blurb: 'Sliced thin, fried hot, then breadcrumbs and shallots at the end.',
    tags: ['side'],
    minutes: 15,
    servings: '4',
    uses: ['zucchini', 'shallots', 'bread', 'butter', 'parsley'],
    seasonings: ['olive oil', 'salt', 'black pepper'],
    steps: [
      'Slice the zucchini an eighth of an inch thick and do not peel them; small ones need nothing else done to them.',
      'Get a wide pan properly hot with oil, add the zucchini and keep it moving — five minutes, salt and pepper in the middle, and you want colour on it, not steam.',
      'Add the breadcrumbs and butter and let the crumbs go brown and crunchy, then the shallots for one more minute.',
      'Parsley over the top, off the heat, and straight to the table. It does not wait.',
    ],
  },

  // cooking.nytimes.com/recipes/1027237-zucchini-butter-pasta
  // nyt cooking — the walnuts are dropped rather than swapped: peanuts on pasta
  // is a different dish, and the parmesan and lemon carry it.
  {
    id: 'zucchini-butter-pasta',
    title: 'Zucchini butter pasta',
    blurb:
      'Grated zucchini cooked to a soft sauce, then pasta, lemon and basil.',
    tags: ['dinner'],
    minutes: 40,
    servings: '4 to 6',
    uses: [
      'zucchini',
      'pasta',
      'garlic',
      'butter',
      'parmesan',
      'lemon',
      'basil',
      'broth',
    ],
    optional: ['bread'],
    seasonings: ['olive oil', 'black pepper', 'salt'],
    steps: [
      'Grate two pounds of zucchini coarsely — this is the recipe that was invented for the ones that got away from you.',
      'Cook it with the garlic, salt and pepper in a wide pan for a minute, then add the stock, turn the heat down, and let it go fifteen to twenty minutes until the zucchini has collapsed into a chunky sauce.',
      'Stir the butter in and watch it loosen; taste, because zucchini needs more salt than you expect.',
      'Cook the pasta, keep a mug of the water, and add the pasta, parmesan and lemon juice to the pan, loosening with the water until it coats.',
      'Basil torn over the top, more parmesan, and a drizzle of oil.',
    ],
  },

  // cooking.nytimes.com/recipes/763407052-crustless-zucchini-and-feta-quiche
  // nyt cooking — no swap; scallions become shallots and the aged cheddar is the
  // cheddar in the fridge. The source page publishes no method, so the steps are
  // the ones the ingredient list implies.
  {
    id: 'crustless-zucchini-feta-quiche',
    title: 'Crustless zucchini and feta quiche',
    blurb:
      'Grated zucchini squeezed dry, set in a custard with feta and cheddar.',
    tags: ['breakfast', 'lunch', 'dinner'],
    minutes: 60,
    servings: '4 to 6',
    uses: ['zucchini', 'eggs', 'milk', 'flour', 'feta', 'cheddar', 'shallots'],
    seasonings: ['olive oil', 'salt', 'black pepper'],
    steps: [
      'Grate the zucchini, salt it, leave it ten minutes, then squeeze it in a towel until it is as dry as you can get it. Wet zucchini is a soggy quiche.',
      'Whisk the eggs with the milk, the flour and a good grind of pepper until there are no lumps left.',
      'Stir in the zucchini, the crumbled feta, most of the cheddar and the sliced shallots.',
      'Pour into an oiled dish, scatter the rest of the cheddar over, and bake at 375°F for thirty-five to forty minutes, until it is set with a wobble at the centre.',
      'It is better warm than hot, and it is genuinely good cold the next day.',
    ],
  },

  // squash — cooking.nytimes.com/search?q=squash (16 results read, 3 here)
  // cooking.nytimes.com/recipes/12944-jean-georges-vongerichtens-squash-on-toast
  // nyt cooking — crème fraîche and ricotta both become feta, which is what is
  // in the fridge; cider vinegar and maple syrup are vinegar and honey.
  {
    id: 'squash-on-toast',
    title: 'Squash on toast',
    blurb: 'Roasted squash mashed with jammy onions, spooned onto fried bread.',
    tags: ['lunch', 'snack', 'side'],
    minutes: 60,
    servings: '4 to 8',
    uses: [
      'winter-squash',
      'onions',
      'vinegar',
      'honey',
      'bread',
      'feta',
      'mint',
    ],
    seasonings: ['chile flakes', 'olive oil', 'coarse salt'],
    steps: [
      'Toss the peeled squash with oil, chile flakes and salt and roast it at 450°F, stirring every few minutes, until it is tender and patched with brown — fifteen minutes or a little more.',
      'At the same time, cook the sliced onion slowly in oil until it is soft and darkening, at least fifteen minutes, then add the vinegar and honey and reduce until it is jam.',
      'Mash the squash and onions together roughly with a fork and taste it. It should be sweet, sour and salty all at once.',
      'Fry thick slices of bread in oil until golden on both sides, spread them with feta, and pile the squash on top.',
      'Coarse salt and a lot of chopped mint. The mint is not optional in the source and it is not optional here.',
    ],
  },

  // cooking.nytimes.com/recipes/1021510-butternut-squash-pasta-with-bacon-and-parmesan
  // nyt cooking — bacon becomes turkey bacon; everything else is pantry.
  {
    id: 'butternut-pasta-bacon',
    title: 'Butternut squash pasta with bacon',
    blurb:
      'Squash and bacon roasted together, then folded through pasta with parmesan.',
    tags: ['dinner'],
    minutes: 50,
    servings: '4 to 6',
    uses: [
      'winter-squash',
      'pasta',
      'turkey-bacon',
      'onions',
      'parmesan',
      'chives',
      'parsley',
    ],
    seasonings: ['red-pepper flakes', 'olive oil', 'black pepper'],
    steps: [
      'Roast the cubed squash with oil, chile flakes, salt and pepper at 375°F for fifteen minutes, then push it to one side of the tray.',
      'Add the diced onion, tossed in oil, and lay the bacon strips next to it. Back in for thirty minutes, stirring once, until the bacon is crisp and the squash is caramelising at the edges.',
      'Cook the pasta while that finishes, and keep a cup of the water.',
      'Chop the bacon. Tip the squash and onion into the pasta pot with the parmesan and half a cup of the water, and stir hard so the squash breaks down and coats everything.',
      'Half the bacon through it, the rest on top with the chives, parsley and more parmesan.',
    ],
  },

  // cooking.nytimes.com/recipes/1023687-roasted-honey-nut-squash-and-chickpeas-with-hot-honey
  // nyt cooking — hot honey is honey with cayenne, so both are seasonings; the
  // yogurt on the side becomes mayonnaise, which is the house rule for that.
  {
    id: 'roasted-squash-chickpeas-honey',
    title: 'Roasted squash and chickpeas with hot honey',
    blurb:
      'Squash and chickpeas roasted hard, then honey, chile and a lot of herbs.',
    tags: ['dinner'],
    minutes: 60,
    servings: '4',
    uses: ['winter-squash', 'chickpeas', 'onions', 'honey', 'thyme'],
    optional: ['cilantro-coriander', 'dill', 'mayonnaise'],
    seasonings: ['garam masala', 'cayenne', 'red-pepper flakes', 'olive oil'],
    steps: [
      'Dry the chickpeas properly on a towel — wet chickpeas steam and never crisp — and get two trays into a 425°F oven, one lined with parchment and one with nothing.',
      'Toss the squash with the spice, salt, thyme, chile flakes and oil, spread it out on the parchment, and put the chickpeas on the bare tray.',
      'Roast both until the squash is tender and the chickpeas are crisp and rattling, twenty-five to thirty minutes, shaking the trays halfway.',
      'Toss the hot squash and chickpeas with the sliced onion, a splash of vinegar and enough honey to make it sticky, plus cayenne if your honey is not hot.',
      'Herbs over the top, and mayonnaise or yogurt on the side if you want something cold against it.',
    ],
  },

  // radishes — cooking.nytimes.com/search?q=radishes (16 results read, 3 here)
  // cooking.nytimes.com/recipes/1017310-butter-stewed-radishes
  // nyt cooking — no swap. Three ingredients and ten minutes, and the thing to
  // do with a bunch that has gone woody in the ground.
  {
    id: 'butter-stewed-radishes',
    title: 'Butter-stewed radishes',
    blurb:
      'Radishes simmered in butter and water until they turn pink and sweet.',
    tags: ['side'],
    minutes: 30,
    servings: '6',
    uses: ['radishes', 'butter'],
    optional: ['dill', 'parsley'],
    seasonings: ['salt', 'black pepper'],
    steps: [
      'Trim the roots and leave a quarter inch of stem on the tops, then halve the radishes from top to bottom.',
      'Wash them properly — garden radishes come with grit in the leaf bases — and put them in a wide pan with salt, pepper, the butter and a cup of water.',
      'Bring it to a boil, cover, and simmer briskly until a knife goes in without resistance, about five minutes. No longer: they go to mush.',
      'Take the lid off, boil the water away until only butter is left, and spoon them out with their juices.',
      'Dill or parsley over the top, and a lot of it.',
    ],
  },

  // cooking.nytimes.com/recipes/1017323-radish-sandwiches-with-butter-and-salt
  // nyt cooking — no swap; the herbs are optional because the sandwich is
  // complete without them.
  {
    id: 'radish-sandwiches',
    title: 'Radish sandwiches with butter and salt',
    blurb: 'A baguette, a lot of butter, a lot of radish, flaky salt.',
    tags: ['lunch', 'snack'],
    minutes: 10,
    servings: '4',
    uses: ['radishes', 'bread', 'butter', 'arugula'],
    optional: ['chives'],
    seasonings: ['tarragon', 'flaky salt'],
    steps: [
      'Soften the butter properly — leave it out, or grate it — because cold butter tears the bread.',
      'Slice the radishes as thin as you can; a mandoline earns its keep here and a sharp knife is fine.',
      'Butter both halves of the bread generously, salt the butter, then layer the radishes over the bottom.',
      'Arugula and a few chopped herbs on top, press the lid down hard, and cut it on the diagonal.',
      'Wrap it and eat it an hour later on a bench somewhere, which is what it is for.',
    ],
  },

  // cooking.nytimes.com/recipes/1024012-roasted-radishes
  // nyt cooking — no swap, and the greens are the best part: leave them on.
  {
    id: 'roasted-radishes',
    title: 'Roasted radishes',
    blurb:
      'Radishes roasted cut-side down until juicy, greens crisp beside them.',
    tags: ['side'],
    minutes: 30,
    servings: '4',
    uses: ['radishes'],
    optional: ['honey', 'lemon', 'garlic'],
    seasonings: ['olive oil', 'salt', 'black pepper'],
    steps: [
      'Halve the radishes from stem to tail and leave the greens on if they are in decent shape — they crisp like kale in the oven.',
      'Toss everything with oil, salt and pepper, and put the radishes cut side down on the tray. Crowd the greens; they shrink.',
      'Roast at 400°F for fifteen to twenty minutes, until the cut faces are golden and a knife slides in.',
      'Honey if you want them sweet, lemon or grated garlic if you want them sharp. Both is allowed.',
    ],
  },
];
