// Captures the gallery screenshots in public/templates from the running site.
//
//   pnpm build && pnpm start      (in one terminal)
//   pnpm capture                  (in another; add template ids to limit it)
//
// Needs Chrome or Edge. Set BROWSER_PATH if it isn't found, SITE to change the URL.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const SITE = process.env.SITE ?? "http://localhost:3000";
const OUT = path.resolve("public/templates");
const WIDTH = 1280;
const HEIGHT = 860;
const AT_ONCE = 4;

const browserPath = [
  process.env.BROWSER_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].find((p) => p && existsSync(p));
if (!browserPath) throw new Error("Chrome or Edge not found. Set BROWSER_PATH.");

const registry = readFileSync("lib/templates/registry.ts", "utf8");
const all = [...registry.matchAll(/^    id: "([a-z0-9-]+)"/gm)].map((m) => m[1]);
const only = process.argv.slice(2);
const ids = only.length ? all.filter((id) => only.includes(id)) : all;

const profile = mkdtempSync(path.join(tmpdir(), "leafront-"));
const browser = spawn(browserPath, [
  "--headless=new",
  "--remote-debugging-port=0",
  `--user-data-dir=${profile}`,
  "--hide-scrollbars",
  "--no-first-run",
  "about:blank",
]);
const endpoint = await new Promise((resolve, reject) => {
  let log = "";
  browser.stderr.on("data", (chunk) => {
    log += chunk;
    const match = log.match(/ws:\/\/\S+/);
    if (match) resolve(match[0]);
  });
  browser.on("exit", () => reject(new Error(`Browser closed early:\n${log}`)));
});

const socket = new WebSocket(endpoint);
await new Promise((resolve) => socket.addEventListener("open", resolve, { once: true }));
let nextId = 0;
const waiting = new Map();
socket.addEventListener("message", ({ data }) => {
  const message = JSON.parse(data);
  const call = waiting.get(message.id);
  if (!call) return;
  waiting.delete(message.id);
  if (message.error) call.reject(new Error(message.error.message));
  else call.resolve(message.result);
});
const send = (method, params = {}, sessionId) =>
  new Promise((resolve, reject) => {
    const id = ++nextId;
    waiting.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });

// Resolves once the template, its photos in view and its fonts have loaded.
const READY = `new Promise(async (done) => {
  const until = Date.now() + 15000;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  while (!(document.querySelector("main h1")?.getBoundingClientRect().height > 0) && Date.now() < until) await wait(100);
  // Hidden rather than removed: React would put it back while starting up.
  const style = document.createElement("style");
  style.textContent = 'nav[aria-label="Leafront"] { display: none !important }';
  document.head.append(style);
  await wait(800);
  const images = () => [...document.images].filter((i) => i.getBoundingClientRect().top < ${HEIGHT});
  while (images().some((i) => !i.complete) && Date.now() < until) await wait(100);
  const fonts = () => [...document.querySelectorAll('link[href*="fonts.googleapis.com"]')];
  while (!(fonts().length && fonts().every((l) => l.sheet)) && Date.now() < until) await wait(100);
  await wait(300);
  await document.fonts.ready;
  await wait(200);
  done(!!document.querySelector("h1") && images().every((i) => i.naturalWidth > 0));
})`;

async function capture(id) {
  const { targetId } = await send("Target.createTarget", {
    url: "about:blank",
    // Pages in background tabs are never drawn, so each gets a window
    newWindow: true,
  });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  await send(
    "Emulation.setDeviceMetricsOverride",
    { width: WIDTH, height: HEIGHT, deviceScaleFactor: 0.75, mobile: false },
    sessionId
  );
  await send("Page.navigate", { url: `${SITE}/preview/${id}` }, sessionId);
  await new Promise((r) => setTimeout(r, 800));
  const { result } = await send(
    "Runtime.evaluate",
    { expression: READY, awaitPromise: true, returnByValue: true },
    sessionId
  );
  const { data } = await send("Page.captureScreenshot", { format: "webp", quality: 82 }, sessionId);
  writeFileSync(path.join(OUT, `${id}.webp`), Buffer.from(data, "base64"));
  await send("Target.closeTarget", { targetId });
  console.log(result.value ? `ok       ${id}` : `CHECK    ${id}`);
}

mkdirSync(OUT, { recursive: true });
try {
  const queue = [...ids];
  await Promise.all(
    Array.from({ length: AT_ONCE }, async () => {
      while (queue.length) await capture(queue.shift());
    })
  );
} finally {
  await send("Browser.close").catch(() => {});
  await new Promise((resolve) => (browser.exitCode === null ? browser.once("exit", resolve) : resolve()));
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
