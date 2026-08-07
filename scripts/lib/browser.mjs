// Shared helper: launch the Chromium that is pre-installed in the build
// environment (PLAYWRIGHT_BROWSERS_PATH), falling back to a direct path
// if the installed playwright version expects a different browser build.
import { chromium } from 'playwright';
import { readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

export async function launchChromium() {
  try {
    return await chromium.launch();
  } catch {
    /* fall through to manual executable discovery */
  }

  const base = process.env.PLAYWRIGHT_BROWSERS_PATH ?? '/opt/pw-browsers';
  const candidates = [];
  if (existsSync(base)) {
    for (const dir of readdirSync(base)) {
      for (const rel of [
        'chrome-linux/chrome',
        'chrome-linux/headless_shell',
        'chrome-headless-shell-linux/headless_shell',
      ]) {
        const p = path.join(base, dir, rel);
        if (existsSync(p)) candidates.push(p);
      }
    }
  }
  if (candidates.length === 0) {
    throw new Error(`No Chromium executable found under ${base}`);
  }
  return chromium.launch({ executablePath: candidates[0] });
}
