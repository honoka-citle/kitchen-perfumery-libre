import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry text for the make.fun bounty; lines joined verbatim into entry.txt.
const text = [
  "Kitchen Perfumery: an inspired-by Libre, from the pantry",
  "Top: lavender buds and mandarin peel in vodka — bright, clean, a little sharp.",
  "Heart: orange blossom water and a drop of jasmine tea concentrate for the white-floral middle.",
  "Base: vanilla extract, a coffee bean, and a pinch of tonka-like warmth from a scraped vanilla pod.",
  "Method: macerate lavender and peel in 30 ml vodka 48 hours, strain, add blossom water and vanilla, rest one week dark. Dab on pulse points. Not affiliated with YSL; an homage in groceries.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
