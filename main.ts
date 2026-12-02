import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Burnt-Butter Kecap Fried Rice. Rice: 2 cups day-old rice, chilled overnight. Sauce: 2 tbsp kecap manis, 1 tbsp soy, 1 tsp fish sauce, 1 tsp sesame oil, white pepper. Protein: 150 g chicken thigh, diced, in 1 tsp soy + 1 tsp cornstarch. Egg: 2. Veg: 1/2 cup peas, 1 carrot, 3 spring onions. Aromatics: 4 garlic cloves, ginger, 1 shallot, minced. Crunch: fry 3 tbsp sliced garlic + 1 dried chilli in 3 tbsp oil 2 min till golden; drain, keep oil.

1. Smoking wok, 1 tbsp crunch oil; sear chicken 2 min; scramble eggs 30 s; set both aside. 2. 1 tbsp oil; fry aromatics 30 s; add carrot, peas, 1 min. 3. Rice in, press flat 1 min to char; toss, repeat once. 4. Sauce round the edges; toss 1 min. 5. Off heat, swirl in 1 tbsp butter till brown — kecap caramelises; fold in chicken, egg, onion. 6. Top with crunch.

Variations: prawns + lime zest; or smoked tofu + mushrooms.
Tips: rice cold and dry (fridge uncovered overnight); don't crowd the wok; sauce round the edges so it smokes on hot metal.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe);
