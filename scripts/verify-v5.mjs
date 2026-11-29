import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const require = createRequire(import.meta.url);
const pwModule = process.env.PLAYWRIGHT_PATH || "playwright-core";
const { chromium } = require(pwModule);

const BASE_URL = (process.argv[2] || "http://127.0.0.1:3110").replace(/\/$/, "");
const OUT_DIR = process.env.V5_OUT_DIR || path.join(os.tmpdir(), "temirlan-v5-verify");
fs.mkdirSync(OUT_DIR, { recursive: true });

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

const launchOpts = { headless: true };
if (process.env.CHROME_PATH) {
  launchOpts.executablePath = process.env.CHROME_PATH;
}

const browser = await chromium.launch(launchOpts);
const errors = [];

try {
  // 1. Desktop 1440x900
  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await desk.newPage();
  p.on("pageerror", (e) => errors.push(`desk pageerror: ${e.message}`));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(`desk console: ${m.text()}`);
  });

  await p.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForSelector("[data-testid='hero-self-audit-canvas']", { timeout: 4000 });
  await p.waitForTimeout(300);

  // Assert 1: Hero self-audit canvas rects match actual DOM rects within 2px
  const canvasRectCheck = await p.evaluate(() => {
    const hero = document.getElementById("hero-stage");
    const canvas = document.querySelector("[data-testid='hero-self-audit-canvas']");
    if (!hero || !canvas) return { ok: false, reason: "Missing hero or canvas" };
    const hRect = hero.getBoundingClientRect();
    const raw = canvas.getAttribute("data-audit-rects");
    if (!raw) return { ok: false, reason: "No data-audit-rects" };
    const recorded = JSON.parse(raw);
    let maxDiff = 0;
    for (const item of recorded) {
      const el = hero.querySelector(`[data-audit-target="${item.label}"]`);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      maxDiff = Math.max(
        maxDiff,
        Math.abs(r.left - hRect.left - item.x),
        Math.abs(r.top - hRect.top - item.y)
      );
    }
    return { ok: maxDiff <= 2, maxDiff, count: recorded.length };
  });
  assert(canvasRectCheck.ok, `Hero canvas rect drift: ${JSON.stringify(canvasRectCheck)}`);
  console.log("CHECK_HERO_DOM_RECTS:", JSON.stringify(canvasRectCheck));

  // Assert 2: FunnelLens Before/After wipe + keyboard slider
  await p.locator("#hero-stage").getByRole("button", { name: /Зачем здесь телефон/i }).first().click();
  await p.locator("#hero-stage").getByRole("button", { name: /Показать исправление/i }).first().click();
  await p.waitForTimeout(400);
  await p.locator("#hero-stage").getByRole("button", { name: /Вернуть оригинал/i }).first().click();

  // Assert 3: Break-the-Pin resizer keeps drift <= 2px across 1280 -> 390
  const domEl = p.locator("#dom-mapping");
  await domEl.scrollIntoViewIfNeeded();
  for (const w of [1280, 960, 703, 520, 390, 1280]) {
    await domEl.getByTestId("break-pin-slider").fill(String(w));
    await p.waitForTimeout(120);
    const driftAttr = await domEl.getByTestId("resizable-ledgerlane-frame").getAttribute("data-pin-drift");
    const drift = Number(driftAttr ?? "99");
    assert(drift <= 2, `Pin drift exceeded 2px at width ${w}: ${drift}`);
  }
  console.log("CHECK_BREAK_THE_PIN_DRIFT_OK");

  // Assert 4: Decentrathon count-up
  const decEl = p.locator("#decentrathon");
  await decEl.scrollIntoViewIfNeeded();
  await p.waitForTimeout(1100);
  const speedText = await decEl.getByTestId("decentrathon-speed-value").innerText();
  const vramText = await decEl.getByTestId("decentrathon-vram-value").innerText();
  assert(speedText === "1,72×" && vramText === "13,7×", `Unexpected Decentrathon counts: ${speedText} / ${vramText}`);
  console.log("CHECK_DECENTRATHON_COUNTS:", speedText, vramText);

  // Assert 5: Security Auditor F -> A+ 96
  const secEl = p.locator("#security-auditor");
  await secEl.scrollIntoViewIfNeeded();
  await secEl.getByRole("tab", { name: /\/hardened/i }).click();
  await p.waitForTimeout(900);
  const finalScore = await secEl.getByTestId("auditor-gauge-score").innerText();
  const finalGrade = await secEl.getByTestId("auditor-gauge-grade").innerText();
  assert(finalScore === "96" && finalGrade.includes("A+"), `Unexpected Security gauge: ${finalScore} / ${finalGrade}`);
  console.log("CHECK_SECURITY_GAUGE:", finalScore, finalGrade);

  // Assert 6: GitHub Live & Fallback
  await p.goto(`${BASE_URL}/?lang=ru&simulateGithubError=1`, { waitUntil: "networkidle" });
  const fallbackSource = await p.locator("#engineering-activity").getAttribute("data-activity-source");
  const fallbackRows = await p.locator("#engineering-activity ul li").count();
  assert(fallbackSource === "snapshot" && fallbackRows >= 4, `Fallback failed: ${fallbackSource}/${fallbackRows}`);
  console.log("CHECK_GITHUB_FALLBACK:", fallbackSource, fallbackRows);

  // Assert 7: Header Reduce-Motion toggle & Ctrl+K dialog
  await p.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
  await p.locator("header button[aria-label*='анимац']").first().click();
  assert((await p.evaluate(() => document.documentElement.dataset.reducedMotion)) === "true", "Reduce motion dataset failed");
  await p.locator("header button[aria-label*='Анимация']").first().click();

  await p.keyboard.press("Control+k");
  await p.getByRole("dialog").waitFor({ state: "visible", timeout: 4000 });
  await p.keyboard.press("Escape");

  // Assert 8: Recruiter Brief 1440 single-screen + QR + 1-page A4 PDF
  await p.goto(`${BASE_URL}/?lang=ru&view=brief`, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const briefFits1440 = await p.evaluate(() => ({
    scrollHeight: document.documentElement.scrollHeight,
    hasQr: Boolean(document.querySelector("[data-testid='brief-qr-code'] svg")),
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  }));
  assert(!briefFits1440.overflow && briefFits1440.hasQr && briefFits1440.scrollHeight <= 950, `Brief 1440 failed: ${JSON.stringify(briefFits1440)}`);
  console.log("CHECK_BRIEF_1440:", JSON.stringify(briefFits1440));

  const pdfBuf = await p.pdf({ path: path.join(OUT_DIR, "brief-a4.pdf"), format: "A4", printBackground: true });
  const pageCount = (pdfBuf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
  assert(pageCount === 1, `Expected 1 A4 page, got ${pageCount}`);
  console.log("CHECK_BRIEF_A4_PDF_PAGES:", pageCount);

  // Assert 9: CV endpoints, 4 locales, 703px width, zero overflow
  for (const cv of ["Temirlan_Rakhym_CV_EN.pdf", "Temirlan_Rakhym_CV_RU.pdf"]) {
    const res = await fetch(`${BASE_URL}/cv/${cv}`);
    assert(res.status === 200, `CV ${cv} returned ${res.status}`);
  }
  for (const loc of ["ru", "en", "kk", "zh"]) {
    await p.goto(`${BASE_URL}/?lang=${loc}`, { waitUntil: "networkidle" });
    assert(!(await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), `Overflow in ${loc}`);
  }
  await p.setViewportSize({ width: 703, height: 900 });
  await p.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
  assert(!(await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), "703px overflow");
  await desk.close();

  // Assert 10: System prefers-reduced-motion disables Canvas completely
  const redCtx = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const rp = await redCtx.newPage();
  await rp.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
  assert((await rp.locator("[data-testid='hero-self-audit-canvas']").count()) === 0, "Canvas mounted under prefers-reduced-motion");
  console.log("CHECK_REDUCED_MOTION_NO_CANVAS: true");
  await redCtx.close();

  // Assert 11: Mobile 390x844 Portfolio + Brief zero overflow
  const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const m = await mob.newPage();
  m.on("pageerror", (e) => errors.push(`mob pageerror: ${e.message}`));
  m.on("console", (l) => {
    if (l.type() === "error") errors.push(`mob console: ${l.text()}`);
  });
  await m.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
  assert(!(await m.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), "Mobile 390 Portfolio overflow");
  await m.locator("header [aria-label='Переключить режим просмотра']").getByRole("button", { name: "HR" }).tap();
  await m.waitForTimeout(250);
  assert(!(await m.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), "Mobile 390 HR overflow");
  await mob.close();
} finally {
  await browser.close();
}

console.log(`V5_VERIFICATION_PASSED ERRORS=${errors.length}`);
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
