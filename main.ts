import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Hide your diary in me and set me to 450° — fire is just shredding with better special effects.`;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
