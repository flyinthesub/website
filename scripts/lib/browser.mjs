// Shared helper: launch the Chromium that is pre-installed in the build
// environment (PLAYWRIGHT_BROWSERS_PATH), falling back to a direct path
// if the installed playwright version expects a different browser build.
import { chromium } from 'playwright';
import { readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

// Chromium doesn't read HTTPS_PROXY on headless Linux, so environments
// whose only egress is a proxy (e.g. Claude Code on the web) need it
// passed explicitly. localhost stays direct for `astro preview`.
// The TLS 1.2 cap is for the same environments: their TLS-intercepting
// proxy resets Chromium's TLS 1.3 handshake but accepts 1.2.
function proxyOptions() {
  const server = process.env.HTTPS_PROXY ?? process.env.https_proxy;
  if (!server) return {};
  const bypass = process.env.NO_PROXY ?? process.env.no_proxy ?? 'localhost,127.0.0.1';
  return { proxy: { server, bypass }, args: ['--ssl-version-max=tls1.2'] };
}

export async function launchChromium() {
  try {
    return await chromium.launch(proxyOptions());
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
  return chromium.launch({ executablePath: candidates[0], ...proxyOptions() });
}
