// The Keeper's Lamp — the hand-in program (Node 22, standard library
// only). It copies game/ and screenshots/ from beside this file to /output
// and writes /output/dossier.json with the vendored make.fun library, so
// the sealed scorer can gate the entry and the judge can read it.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { lstatSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the others
// refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files in game/ or 48 MiB of game files in
// all, or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(out, 'game', caps, err));
  process.exitCode = 1;
}

// ---- dossier refusals: this block is the same in every make.fun game and
// app kit's main.ts ----

/**
 * Every refusal buildDossier would make of `dir` under `caps`, one line
 * each, where buildDossier itself stops at the first: a cap
 * (`dossier cap:`) with the path over it and what was measured, a count or
 * bytes, or another rule a file breaks (`dossier:`). `root` is the
 * directory the kit hands in, game or app. It reads only directory listings
 * and each screenshot's first 8 bytes.
 */
function dossierRefusals(dir: string, root: 'game' | 'app', caps: DossierCaps): string[] {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const cap = (k: 'max_files' | 'max_bytes' | 'path_max_bytes'): number | undefined =>
    (caps as unknown as Record<string, number | undefined>)[`${root}_${k}`];
  const isDirectory = (path: string): boolean => {
    try {
      return lstatSync(path).isDirectory();
    } catch {
      return false;
    }
  };
  const listing = (path: string, shown: string) => {
    try {
      return readdirSync(path, { withFileTypes: true });
    } catch {
      found.push(`dossier: ${shown} cannot be read`);
      return [];
    }
  };
  const walk = (path: string, shown: string, depth: number): void => {
    if (depth > 64) {
      found.push(`dossier: ${shown} is nested too deep`);
      return;
    }
    for (const entry of listing(path, shown)) {
      const child = join(path, entry.name);
      const shownChild = `${shown}/${entry.name}`;
      if (Buffer.byteLength(shownChild, 'utf8') > (caps.game_path_max_bytes ?? 1000)) {
        found.push(`dossier cap: ${shownChild} path over ${n(caps.game_path_max_bytes ?? 1000)} bytes`);
      }
      if (entry.isDirectory()) walk(child, shownChild, depth + 1);
    }
  };
  const gameDir = join(dir, root);
  const gameFiles = listing(gameDir, root);
  let fileCount = 0;
  let totalBytes = 0;
  const countFiles = (path: string): void => {
    for (const entry of listing(path, path)) {
      const child = join(path, entry.name);
      if (entry.isDirectory()) {
        fileCount += 1;
        countFiles(child);
      } else {
        fileCount += 1;
        try {
          totalBytes += lstatSync(child).size;
        } catch {
          found.push(`dossier: ${child} cannot be read`);
        }
      }
    }
  };
  countFiles(gameDir);
  const maxFiles = cap('max_files');
  if (maxFiles !== undefined && fileCount > maxFiles) {
    found.push(`dossier cap: ${root} holds ${n(fileCount)} files, over ${n(maxFiles)}`);
  }
  const maxBytes = cap('max_bytes');
  if (maxBytes !== undefined && totalBytes > maxBytes) {
    found.push(`dossier cap: ${root} holds ${n(totalBytes)} bytes, over ${n(maxBytes)}`);
  }
  walk(gameDir, root, 0);
  const shotsDir = join(dir, 'screenshots');
  if (existsSync(shotsDir)) {
    const shots = listing(shotsDir, 'screenshots').filter((e) => !e.isDirectory());
    const shotMax = caps.screenshots?.max ?? 4;
    if (shots.length > shotMax) {
      found.push(`dossier cap: screenshots holds ${shots.length} files, over ${shotMax}`);
    }
    const shotMaxBytes = caps.screenshots?.max_bytes ?? 262144;
    for (const shot of shots) {
      try {
        const size = lstatSync(join(shotsDir, shot.name)).size;
        if (size > shotMaxBytes) {
          found.push(`dossier cap: screenshots/${shot.name} is ${n(size)} bytes, over ${n(shotMaxBytes)}`);
        }
      } catch {
        found.push(`dossier: screenshots/${shot.name} cannot be read`);
      }
    }
  }
  void gameFiles;
  return found;
}

function refusalReport(dir: string, root: 'game' | 'app', caps: DossierCaps, err: DossierError): string {
  const lines = dossierRefusals(dir, root, caps);
  lines.push(`dossier: ${err.message}`);
  return lines.join('\n');
}
