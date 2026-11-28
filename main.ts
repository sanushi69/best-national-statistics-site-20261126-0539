// StatAtlas — the hand-in program for the make.fun bounty
// "Make the best national statistics site" (best-national-statistics-site-20261126-0539).
//
// The site itself is plain static files under app/ (index.html, style.css,
// data.js, app.js): no build step, no network requests, it opens in any
// browser from app/index.html. This program hands it in: it copies app/ and
// screenshots/ from beside this file into the output directory and writes
// dossier.json there with the vendored make.fun library, so the judge reads
// the site's screenshots, first-load totals and source outline.
//
// Run outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (Node 22.18+ runs this TypeScript as it is; the grader runs Node 22.23.4.)

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fresh output directory, then the site and its screenshots, verbatim.
mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The dossier is byte for byte what the vendored library writes from the
// output tree: the gate rebuilds it with its own copy and compares. The caps
// below are the scorer's own (see the kit's RULES.txt): at most 4 screenshots
// of 256 KiB, at most 993 files / 16 MiB under app/, 160 KiB of dossier text.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
