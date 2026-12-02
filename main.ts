// The Dinner Table Argument Line — one unpopular food opinion, stated like a
// guest blurting it out mid-meal. Built from two parts, written once.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE_A = "Ketchup on a well-done steak is fine — ";
const LINE_B = "the real crime is ordering the steak well-done in the first place.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE_A + LINE_B + "\n", "utf8");
