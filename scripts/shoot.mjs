#!/usr/bin/env node
// Real-device screenshots of the built app (run `npx next build` first).
// Serves out/ and headless Chrome for the duration of the run only.
// Usage: node scripts/shoot.mjs OUT_DIR /path "name:w:h[:dpr]|wait:ms|click:text|tap:css|shot:file" ...
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const [outArg, path, ...specs] = process.argv.slice(2);
const OUT = resolve(outArg);
const ROOT = resolve(import.meta.dirname, "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome for Testing";
const APP = Number(process.env.APP_PORT ?? 4173);
const EXTERNAL = Boolean(process.env.APP_PORT); // an already running server (e.g. `next dev` on 3000): do not start our own
const DBG = 9333;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function until(url, tries = 60) {
  for (let i = 0; i < tries; i++) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await sleep(500);
  }
  throw new Error(`timeout waiting for ${url}`);
}

const procs = [];
const stop = () => procs.forEach((p) => { try { process.kill(-p.pid, "SIGKILL"); } catch {} });
process.on("exit", stop);
process.on("SIGINT", () => process.exit(1));
process.on("SIGTERM", () => process.exit(1));
process.on("SIGHUP", () => process.exit(1));

mkdirSync(OUT, { recursive: true });
for (const port of EXTERNAL ? [DBG] : [APP, DBG]) {
  if (await fetch(`http://127.0.0.1:${port}/`).then(() => true, () => false)) throw new Error(`port ${port} already in use`);
}
if (!EXTERNAL) // the site is a static export (`npx next build` writes out/): serve that folder
if (!EXTERNAL) procs.push(spawn("python3", ["-m", "http.server", String(APP), "-d", join(ROOT, "out")], { cwd: ROOT, stdio: "ignore", detached: true }));
procs.push(
  spawn(
    CHROME,
    [
      "--headless=new", `--remote-debugging-port=${DBG}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "gf-chrome-"))}`,
      "--use-angle=metal", "--ignore-gpu-blocklist", "--hide-scrollbars", "--no-first-run", "about:blank",
    ],
    { stdio: "ignore", detached: true },
  ),
);

try {
  await until(`http://localhost:${APP}/`);
  await until(`http://127.0.0.1:${DBG}/json/version`);
  for (const spec of specs) {
    // spec: name:width:height:dpr | step | step ...   steps: wait:ms  click:text  tap:cssSelector  shot:name
    const [head, ...steps] = spec.split("|");
    const [name, w, h, dpr = "1"] = head.split(":");
    const tab = await (await fetch(`http://127.0.0.1:${DBG}/json/new?about:blank`, { method: "PUT" })).json();
    const ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise((res, rej) => ((ws.onopen = res), (ws.onerror = rej)));
    let id = 0;
    const pending = new Map();
    ws.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.id && pending.has(m.id)) pending.get(m.id)(m);
      else if (m.method === "Runtime.exceptionThrown") console.log("PAGE ERROR:", m.params.exceptionDetails?.exception?.description ?? m.params.exceptionDetails?.text);
      else if (m.method === "Runtime.consoleAPICalled" && (m.params.type === "error" || m.params.type === "warning")) console.log(`CONSOLE ${m.params.type.toUpperCase()}:`, m.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 4000));
    };
    const send = (method, params = {}) =>
      new Promise((res) => {
        const i = ++id;
        pending.set(i, res);
        ws.send(JSON.stringify({ id: i, method, params }));
      });
    const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, returnByValue: true })).result?.result?.value;
    const shoot = async (file) => {
      const shot = await send("Page.captureScreenshot", { format: "png" });
      writeFileSync(join(OUT, `${file}.png`), Buffer.from(shot.result.data, "base64"));
      console.log("shot", join(OUT, `${file}.png`));
    };
    await send("Page.enable");
    await send("Runtime.enable");
    await send("Emulation.setFocusEmulationEnabled", { enabled: true });
    await send("Page.bringToFront");
    // headless inherits the OS "reduce motion" setting: force the normal experience so captures match what players see
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
    await send("Emulation.setDeviceMetricsOverride", {
      width: Number(w), height: Number(h), deviceScaleFactor: Number(dpr), mobile: Number(w) < 700,
    });
    await send("Page.navigate", { url: `http://localhost:${APP}${path}` });
    await sleep(1500);
    for (const step of steps) {
      const [kind, ...rest] = step.split(":");
      const arg = rest.join(":");
      if (kind === "wait") await sleep(Number(arg));
      else if (kind === "shot") await shoot(arg);
      else if (kind === "press") {
        const [x, y] = arg.split(",").map(Number);
        for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
      } else if (kind === "presst") {
        // a trusted mouse press on the center of the button containing this text (counts as a user gesture)
        const rect = await evaluate(`(()=>{const t=${JSON.stringify(arg)};const e=[...document.querySelectorAll('button,a')].find(b=>(b.textContent||'').includes(t)||(b.getAttribute('aria-label')||'').includes(t));if(!e)return null;const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);
        if (!rect) console.log("presst miss:", arg);
        else for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: rect.x, y: rect.y, button: "left", clickCount: 1 });
      } else if (kind === "eval") console.log("eval:", JSON.stringify(await evaluate(arg)));
      else if (kind === "tapuntil") {
        // "BUTTON>>TARGET": keep clicking BUTTON (a dialogue reply) every 0.5 s until TARGET exists in the page
        const [button, target] = arg.split(">>");
        let found = false;
        for (let i = 0; i < 240 && !found; i++) {
          found = await evaluate(`(()=>{if(document.querySelector(${JSON.stringify(target)}))return true;const b=document.querySelector(${JSON.stringify(button)});if(b)b.click();return false})()`);
          if (!found) await sleep(500);
        }
        if (!found) console.log("tapuntil miss:", target);
      } else if (kind === "tapw") {
        // wait (up to 30 s) for the element, then click it: for dialogue replies that show up once the line is typed
        let ok = false;
        for (let i = 0; i < 150 && !ok; i++) {
          ok = await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(arg)});if(e){e.click();return true}return false})()`);
          if (!ok) await sleep(200);
        }
        if (!ok) console.log("tapw miss:", arg);
      } else if (kind === "tap") {
        const ok = await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(arg)});if(e){e.click();return true}return false})()`);
        if (!ok) console.log("tap miss:", arg);
      } else if (kind === "click") {
        const ok = await evaluate(
          `(()=>{const t=${JSON.stringify(arg)};const e=[...document.querySelectorAll('button,a')].find(b=>(b.textContent||'').includes(t)||(b.getAttribute('aria-label')||'').includes(t));if(e){e.click();return true}return false})()`,
        );
        if (!ok) console.log("click miss:", arg);
      }
    }
    ws.close();
    await fetch(`http://127.0.0.1:${DBG}/json/close/${tab.id}`);
  }
} finally {
  stop();
}
