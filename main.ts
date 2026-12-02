import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `One Pound, One Perfect Banana Cake — Mbah Sari's Sunday Loaf.

1 lb (454 g) each: plain flour, butter, caster sugar, eggs (about 8), very ripe bananas (4, skins black). Plus 2 tsp baking powder, 1 tsp soda, 1 tsp vanilla, 1/2 tsp salt.

Heat oven to 175°C. Butter a 23x13 cm tin, line with paper. Cream butter and sugar 4 min until pale. Beat in eggs one at a time, then vanilla. Mash bananas with a fork, never a blender, and fold in. Sift in flour, powder, soda, salt; fold 12 strokes only. Bake 55-60 min until a skewer shows moist crumbs, not wet batter. Cool 15 min in tin, then on a rack.

Variations: 100 g dark chocolate chunks folded in; or swap 50 g flour for cocoa, top with 60 g toasted walnuts.

Tips: (1) black-skinned bananas carry the flavour, yellow ones taste of nothing; (2) 12 strokes only, or the crumb turns tough; (3) middle rack, so the top rises level. Mbah Sari has baked it every Sunday since 1987; the queue at her Yogyakarta warung forms before the oven dings.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
