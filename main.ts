// main.ts — entrypoint for the black-friday-deal-finder-01 submission.
//
// Copies the static app/ and screenshots/ folders that sit beside this file
// into the output directory, then writes dossier.json through the vendored
// makefun-frontend library. Node 22 standard library only, no network.
//
// Deterministic: running this twice into two different output directories
// produces byte-identical trees. The output directory itself is never
// deleted (the grader owns it); only its contents are cleared first.

import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The caps the bounty gate hands buildDossier (competition.yaml, gate rows):
// text 160 KiB, 3–4 screenshots at most 256 KiB each, app/ at most 993
// entries / 16 MiB, paths at most 1,000 UTF-8 bytes. Passing them here makes
// this program fail exactly where the scorer would.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
} as const;

async function clearContents(dir: string): Promise<void> {
  await mkdir(dir, { recursive: true });
  for (const entry of await readdir(dir)) {
    await rm(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  // The output directory itself is never deleted (the grader owns it);
  // only its contents are cleared first.
  clearContents(OUTPUT_DIR)
    .then(async () => {
      // Static site (plain HTML/CSS/JS, no build step).
      await cp(join(HERE, "app"), join(OUTPUT_DIR, "app"), {
        recursive: true,
      });
      // Real browser renders of the site.
      await cp(join(HERE, "screenshots"), join(OUTPUT_DIR, "screenshots"), {
        recursive: true,
      });
      // Dossier written by the vendored library from the copied tree,
      // byte-identical every run for the same input.
      const dossier = buildDossier(OUTPUT_DIR, DOSSIER_CAPS);
      writeFileSync(join(OUTPUT_DIR, "dossier.json"), dossier);
    })
    .catch((error: unknown) => {
      console.error(error);
      process.exitCode = 1;
    });
}

main();
