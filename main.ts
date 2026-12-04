import { mkdirSync, writeFileSync } from "node:fs";

// One complete omelette recipe: amounts, steps with times and heat, variations and tips.
const line = "THE ONE-PAN GOLDEN OMELETTE (1 serving). You need: 3 eggs; 1 tbsp milk; 15g butter; 40g grated cheddar; 2 spring onions, sliced; 1/4 red pepper, diced; salt and black pepper. Steps: 1) Beat eggs, milk, salt and pepper until just blended, no streaks. 2) Melt butter in a 20cm non-stick pan on medium heat until foaming, 1 minute. 3) Add pepper, cook 1 minute; add spring onions, 30 seconds. 4) Pour in eggs; draw the edges to the centre with a spatula for 30 seconds, tilting the pan so runny egg fills the gaps. 5) When the top is just set but glossy (about 1 minute), scatter cheddar, fold in half, slide onto a warm plate. Variations: (a) Mushroom and thyme - swap pepper for 60g mushrooms and a pinch of thyme. (b) Spicy tuna - fold in 50g drained tuna and chili flakes. Tips: room-temperature eggs whip fluffier; never cook past medium heat or it turns rubbery; rest it 30 seconds in the pan off the heat so the centre finishes in steam.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
