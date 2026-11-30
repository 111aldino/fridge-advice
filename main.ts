// Entry writer for the fridge-advice bounty — final wording lives here
// The program only writes one fixed line; no extra formatting is added.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FINAL_LINE = "Hide your diary in me and set me to 450° — fire is just shredding with better special effects.";
const FALLBACK_FOLDER = "/output";
const FILE_NAME = "entry.txt";
const TEXT_ENCODING = "utf8" as const;

function pickDestinationFolder(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return configured ? configured : FALLBACK_FOLDER;
}

function makeSureFolderExists(folder: string): void {
  mkdirSync(folder, { recursive: true });
}

function saveFinalLine(folder: string): void {
  const destination = join(folder, FILE_NAME);
  writeFileSync(destination, FINAL_LINE, TEXT_ENCODING);
}

const destinationFolder = pickDestinationFolder();
makeSureFolderExists(destinationFolder);
saveFinalLine(destinationFolder);
