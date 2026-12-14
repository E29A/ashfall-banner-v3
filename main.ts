// Emberfall Banner II — deterministic hand-in (Node 22, standard library only).
//
// The game is this directory's game/ folder: one self-contained index.html
// (canvas tactics, no library, no network request, no external asset) that a
// desktop browser loads offline. This program copies game/ and screenshots/
// beside this file into the output directory and writes dossier.json, the
// summary the judge reads, with the vendored make.fun library.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output is byte-identical between runs: no timestamps, no randomness,
// no environment data is written into any output file.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TITLE =
  'Emberfall Banner II: 10 Maps, 10 Hero Classes, 15 Enemy Types, ' +
  '30 Abilities, 13 Terrain Rules, 3 Bosses';

// The scorer's caps: 3-4 screenshots, each at most 256 KiB, dossier text
// capped so the judge summary stays readable.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function checkScreenshots(dir: string): string[] {
  if (!existsSync(dir)) fail('screenshots/ is missing');
  const names = readdirSync(dir)
    .filter((name) => !name.startsWith('.'))
    .sort();
  if (names.length < 3 || names.length > 4) {
    fail(`screenshots/ must hold 3 or 4 images, found ${names.length}`);
  }
  for (const name of names) {
    if (!/\.(jpe?g|png)$/i.test(name)) fail(`screenshots/${name} is not a JPEG or PNG`);
    const bytes = statSync(join(dir, name)).size;
    if (bytes > 262144) fail(`screenshots/${name} is ${bytes} bytes (max 262144)`);
    if (bytes === 0) fail(`screenshots/${name} is empty`);
  }
  return names;
}

function checkGame(dir: string): void {
  const index = join(dir, 'index.html');
  if (!existsSync(index)) fail('game/index.html is missing');
  const bytes = statSync(index).size;
  if (bytes === 0) fail('game/index.html is empty');
  console.log(`game/index.html: ${bytes} bytes (single-file, offline)`);
}

function main(): void {
  const gameDir = join(here, 'game');
  const shotsDir = join(here, 'screenshots');
  checkGame(gameDir);
  const shots = checkScreenshots(shotsDir);

  mkdirSync(out, { recursive: true });
  cpSync(gameDir, join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

  let dossier: string;
  try {
    dossier = buildDossier(out, caps);
  } catch (err) {
    fail(`buildDossier refused this entry: ${err instanceof Error ? err.message : String(err)}`);
  }
  writeFileSync(join(out, 'dossier.json'), dossier);

  console.log(TITLE);
  console.log(`screenshots: ${shots.join(', ')}`);
  console.log(`dossier.json: ${Buffer.byteLength(dossier)} bytes`);
  console.log(`hand-in complete -> ${out}`);
}

main();
