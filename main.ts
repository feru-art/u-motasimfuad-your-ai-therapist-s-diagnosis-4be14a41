import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type EntryText = {
  readonly line: string;
  readonly characterLimit: number;
};

const entry: EntryText = {
  line: "You practice honesty with me because this room can be deleted; findings: candor, only where it leaves no witness.",
  characterLimit: 200,
};

function countCharacters(text: string): number {
  return [...text].length;
}

function assertGate(text: string, limit: number): void {
  const characters = countCharacters(text);
  if (characters < 1 || characters > limit) {
    throw new Error(`entry.txt must hold 1 to ${limit} characters`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must hold exactly one line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only white space");
  }
}

function resolveOutputPath(): string {
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDirectory, { recursive: true });
  return join(outputDirectory, "entry.txt");
}

function writeDiagnosis(): void {
  assertGate(entry.line, entry.characterLimit);
  const outputPath = resolveOutputPath();
  writeFileSync(outputPath, entry.line, "utf8");
}

writeDiagnosis();
