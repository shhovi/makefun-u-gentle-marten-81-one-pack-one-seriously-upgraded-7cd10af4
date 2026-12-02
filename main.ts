import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entryText: string = `One Pack, One Seriously Upgraded Bowl
Base: 1 pack instant noodles 85g + seasoning.
Broth booster: 1 tsp white miso + 1 tsp tomato paste + 1/2 tsp fish sauce + 1 tsp chili crisp + 1 tsp lime juice.
Protein: 50g tuna in oil, drained | Veg: 40g baby spinach + 30g enoki | Egg: 1 | Topping: 1 tbsp fried shallots + 1 tsp sesame + scallion.
1) Medium heat: boil 500ml water, cook egg 6m30s, chill, peel.
2) High heat: boil noodles 2m, enoki last 30s. Save 180ml water, drain.
3) Off heat in bowl: whisk miso, tomato, fish sauce, seasoning, chili crisp + saved water.
4) Add noodles + spinach, toss 20s. Top tuna, halved egg, shallots, sesame, scallion, lime.
Taste: deep umami, bright lime, warm chili, rich tuna-egg, springy noodles stay central.
Variations: A) 60g cooked shrimp + 1/2 tsp shrimp paste for tuna. B) Veg: 60g silken tofu + 1 tsp mushroom powder, no fish sauce.
Tips: 1) Miso off heat keeps aroma. 2) Undercook noodles 30s; broth finishes them. 3) Lime last for fresh acid.`;

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath: string = join(outputDir, "entry.txt");
const finalText: string = entryText + "\n";
const charCount: number = [...finalText].length;

if (charCount < 1 || charCount > 1000 || finalText.trim().length === 0) {
  console.error(`Invalid entry: ${charCount} characters`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, finalText, "utf8");
console.log(`Wrote ${charCount} characters to ${outputPath}`);
process.exit(0);
