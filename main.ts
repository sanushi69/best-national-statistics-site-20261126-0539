// Entry 2 hand-in for "Make the best national statistics site".
// Copies app/ and screenshots/ into /output and writes dossier.json with
// buildDossier from the kit's vendor/makefun-frontend.ts, unchanged.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const SCREENSHOT_MAX = 4;
const SCREENSHOT_MAX_BYTES = 262144;

// Fail loudly instead of silently copying a missing or oversize screenshot:
// the dossier build would only reject it later, after the copy.
const shotsDir = join(here, "screenshots");
if (existsSync(shotsDir)) {
  const shots = readdirSync(shotsDir).sort();
  if (shots.length > SCREENSHOT_MAX) {
    throw new Error(
      `too many screenshots: ${shots.length} found, max ${SCREENSHOT_MAX}`,
    );
  }
  for (const name of shots) {
    const p = join(shotsDir, name);
    const st = statSync(p);
    if (!st.isFile()) throw new Error(`screenshot is not a file: ${name}`);
    if (st.size > SCREENSHOT_MAX_BYTES) {
      throw new Error(
        `screenshot ${name} is ${st.size} bytes, over the ${SCREENSHOT_MAX_BYTES}-byte cap`,
      );
    }
  }
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
