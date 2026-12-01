// One Pack, One Seriously Upgraded Bowl
// Writes the complete upgraded recipe for a single pack of instant
// noodles to /output/entry.txt (1-1000 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `MISO-PEANUT CRUNCH NOODLES
Base: 1 pack chicken instant noodles (80g) + seasoning sachet.
Broth boost: 1 tsp miso, 1 tbsp peanut butter, 1 tsp soy, 1/2 tsp chilli crisp, 1 tsp lime juice, 1/2 tsp sugar.
Protein: 1 egg; 60g firm tofu, cubed.
Veg: 1 spring onion, sliced; 30g spinach; 4 cherry tomatoes, halved.
Toppings: 1 tbsp crushed peanuts, 1 tsp sesame seeds.
1. Boil 400ml water on high; add noodles, cook 2 min.
2. Whisk miso, peanut butter, soy, chilli crisp, sugar + 3 tbsp hot broth in the bowl.
3. Add tofu + spinach to the pot; cook 1 min on medium.
4. Crack egg in, lid on, heat off; poach 2 min - yolk runny.
5. Drain, keep 4 tbsp broth. Toss noodles in, add broth, top with egg, tomatoes, onion, peanuts, sesame, lime.
Variations: (1) Tofu -> 60g shredded chicken + sriracha. (2) Peanut butter -> tahini + lemon; add cucumber ribbons.
Tips: (1) Sauce bowl first: every strand coated. (2) Only 4 tbsp broth: rich, never soggy. (3) Top last, eat at once - crunch fades fast.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} chars)`);
