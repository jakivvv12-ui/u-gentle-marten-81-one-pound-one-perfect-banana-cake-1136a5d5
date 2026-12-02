import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Five-Pound Banana Cake
454g (1 lb) each: plain flour, soft butter, sugar, eggs (about 8-9, weighed in shell), very ripe bananas; plus 8g baking powder, 6g fine salt, 2 tsp vanilla.
Heat oven 170C/340F. Line a 23x13cm loaf tin. Mash bananas until glossy, with a few soft lumps. Beat butter+sugar 3 min until pale; add eggs one by one, beating well. Fold in flour, baking powder, salt just until no dry streaks; fold in banana+vanilla. Scrape into tin, level, bake 65-75 min until deep golden, springy, and a skewer shows moist crumbs, not wet batter. Rest 15 min, unmould, cool 45 min: tender, buttery crumb with banana perfume in every slice.
Variations: 1) fold 100g toasted walnuts + 1 tsp cinnamon; 2) swirl 80g dark chocolate chunks and finish with a pinch of flaky salt.
Tips: use bananas black-spotted and fragrant for flavour; room-temperature eggs and gentle folding keep the rise even; do not overbake—pull at moist crumbs and wrap warm for a moist crumb.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), text, "utf8");
