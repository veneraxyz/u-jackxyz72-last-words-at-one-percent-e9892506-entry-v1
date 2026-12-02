import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I used my last one percent keeping your screen lit while you scrolled past the charger sitting right beside you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
