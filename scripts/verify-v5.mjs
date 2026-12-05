import { createRequire } from "node:module";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const require = createRequire(import.meta.url);
const pwModule = process.env.PLAYWRIGHT_PATH || "playwright-core";
const { chromium } = require(pwModule);

const BASE_URL = (process.argv[2] || "http://127.0.0.1:3110").replace(/\/$/, "");
const OUT_DIR = process.env.V5_OUT_DIR || path.join(os.tmpdir(), "temirlan-v6-verify");
fs.mkdirSync(OUT_DIR, { recursive: true });

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

const launchOpts = { headless: true };
if (process.env.CHROME_PATH) {
  launchOpts.executablePath = process.env.CHROME_PATH;
} else if (fs.existsSync("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe")) {
  launchOpts.executablePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
}

const browser = await chromium.launch(launchOpts);
const errors = [];

try {
  // 0. SSR <html lang="en"> without client JS
  const ssrHtml = await (await fetch(`${BASE_URL}/?lang=en`)).text();
  assert(/<html[^>]*\blang=["']en["']/i.test(ssrHtml), "SSR HTML did not set <html lang=\"en\"> on /?lang=en");
  console.log("CHECK_SSR_HTML_LANG_EN: ok");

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

  // Single accessible H1 with aria-label
  const h1Check = await p.evaluate(() => {
    const h1s = Array.from(document.querySelectorAll("h1"));
    return {
      count: h1s.length,
      ariaLabel: h1s[0]?.getAttribute("aria-label") || "",
    };
  });
  assert(h1Check.count === 1 && h1Check.ariaLabel.length > 3, `Expected 1 accessible H1 with aria-label, got ${JSON.stringify(h1Check)}`);
  console.log("CHECK_SINGLE_ACCESSIBLE_H1:", JSON.stringify(h1Check));

  // Docked desktop showcase proof card must sit BELOW screenshot (no overlap)
  const dockCheck = await p.evaluate(() => {
    const img = document.querySelector("#hero-slice-stage img[alt*='Pre-Release Site Auditor']");
    const card = document.querySelector("[data-testid='showcase-proof-card']");
    if (!img || !card) return { ok: false, reason: "Missing desktop img or showcase-proof-card" };
    const ir = img.getBoundingClientRect();
    const cr = card.getBoundingClientRect();
    return {
      ok: cr.top >= ir.bottom - 2,
      imgBottom: Math.round(ir.bottom),
      cardTop: Math.round(cr.top),
    };
  });
  assert(dockCheck.ok, `Desktop showcase proof card overlapped screenshot: ${JSON.stringify(dockCheck)}`);
  console.log("CHECK_DESKTOP_SHOWCASE_DOCKED:", JSON.stringify(dockCheck));

  // Header links strictly compact (<= 4 links including logo = Projects, Experience, Contacts)
  const navCount = await p.locator("header nav a").count();
  assert(navCount === 3, `Expected 3 header nav links, got ${navCount}`);
  console.log("CHECK_HEADER_NAV_LINKS:", navCount);

  // Assert dark Hero fits inside standard 1366x768 laptop viewport with zero dark overhang below fold
  await p.setViewportSize({ width: 1366, height: 768 });
  await p.waitForTimeout(150);
  const heroLaptopBottom = await p.evaluate(() => {
    const hero = document.getElementById("hero-stage");
    return hero ? Math.round(hero.getBoundingClientRect().bottom) : 9999;
  });
  assert(heroLaptopBottom <= 768, `Dark Hero spilled below 1366x768 fold: bottom=${heroLaptopBottom}`);
  console.log("CHECK_HERO_FITS_LAPTOP_1366x768:", heroLaptopBottom);
  await p.setViewportSize({ width: 1440, height: 900 });
  await p.waitForTimeout(250);

  // Assert Hero canvas rects match actual DOM rects within 2px & no decorative CTA pins exist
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

  // Assert X-Ray lens sits at z-30 (above Pre-Release Site Auditor z-10) with pointer-events: none & fires hover Easter eggs
  const xrayCheck = await p.evaluate(() => {
    const lens = document.querySelector("[data-testid='hero-xray-lens-canvas']");
    if (!lens) return { ok: false, reason: "Missing hero-xray-lens-canvas" };
    const cs = window.getComputedStyle(lens);
    return {
      ok: cs.zIndex === "30" && cs.pointerEvents === "none",
      zIndex: cs.zIndex,
      pointerEvents: cs.pointerEvents,
    };
  });
  assert(xrayCheck.ok, `X-Ray lens overlay invalid: ${JSON.stringify(xrayCheck)}`);

  const standBox = await p.locator("[data-easter-egg='auditor-studio']").boundingBox();
  assert(standBox, "Missing auditor-studio target");
  await p.mouse.move(standBox.x + standBox.width * 0.35, standBox.y + standBox.height * 0.55);
  await p.waitForTimeout(180);
  const standEgg = await p.locator("[data-testid='hero-xray-lens-canvas']").getAttribute("data-active-egg");
  assert(
    standEgg === "auditor-studio" || standEgg === "auditor-pin",
    `Expected auditor hover egg, got ${standEgg}`
  );

  const portraitBox = await p.locator("[data-easter-egg='portrait']").boundingBox();
  assert(portraitBox, "Missing portrait easter-egg target");
  await p.mouse.move(portraitBox.x + portraitBox.width / 2, portraitBox.y + portraitBox.height / 2);
  await p.waitForTimeout(180);
  const portraitEgg = await p.locator("[data-testid='hero-xray-lens-canvas']").getAttribute("data-active-egg");
  assert(portraitEgg === "portrait", `Expected portrait hover egg, got ${portraitEgg}`);
  console.log("CHECK_HERO_XRAY_OVER_STUDIO_AND_EGGS: ok", JSON.stringify({ standEgg, portraitEgg }));

  // Showcase single pin + collapsible details + Before/After zone + result change + keyboard arrows
  const mainPin = p.getByTestId("showcase-main-pin");
  await mainPin.focus();
  await p.keyboard.press("Enter");
  const detailsEl = p.getByTestId("showcase-tech-details");
  assert(await detailsEl.isVisible(), "Technical details <details> not rendered on expand");
  assert(!(await detailsEl.evaluate((el) => el.open)), "Technical details should be collapsed by default");
  await detailsEl.locator("summary").click();
  assert(await detailsEl.evaluate((el) => el.open), "Technical details failed to open");

  const beforeResult = await p.getByTestId("showcase-result-copy").innerText();
  const beforeZone = await p.getByTestId("showcase-active-zone").getAttribute("data-state");
  const desktopCopyBox = await p.getByTestId("showcase-result-copy").boundingBox();
  const desktopCounterBefore = await p.getByTestId("desktop-storage-counter").innerText();
  const desktopReportLinkCount = await p.locator("[data-testid='showcase-proof-card'] [data-testid='showcase-primary-report-link']").count();
  assert(
    beforeResult.includes("OWASP 60/100") &&
      desktopCopyBox &&
      desktopCopyBox.height <= 48 &&
      desktopCounterBefore.includes("60") &&
      desktopReportLinkCount === 1,
    `Unexpected beforeResult copy/counter/linkCount: copy=${beforeResult}, height=${desktopCopyBox?.height}, counter=${desktopCounterBefore}, links=${desktopReportLinkCount}`
  );
  // Technical links stay cleanly inside expandable <details>
  const secTabLink = await detailsEl.locator("a[href*='pre-release-auditor.vercel.app/?demo=1&tab=security']").count();
  const paramsTabLink = await detailsEl.locator("a[href*='pre-release-auditor.vercel.app/?demo=1&tab=params']").count();
  assert(secTabLink >= 1 && paramsTabLink >= 1, `Missing auditor tab links inside <details>: sec=${secTabLink}, params=${paramsTabLink}`);

  await p.locator("#hero-stage").getByRole("button", { name: /Сравнить с Grade A\+/i }).first().click();
  await p.waitForTimeout(400);
  const afterResult = await p.getByTestId("showcase-result-copy").innerText();
  const afterZone = await p.getByTestId("showcase-active-zone").getAttribute("data-state");
  assert(beforeZone === "before" && afterZone === "after", `Active highlight did not switch: ${beforeZone}->${afterZone}`);
  assert(afterResult.includes("OWASP 100/100"), `Unexpected afterResult copy: ${afterResult}`);

  console.log("CHECK_SHOWCASE_BEFORE_AFTER_AND_DETAILS: ok");

  // Assert #dom-mapping has 3-in-1 unified modules grid + live 1280x800 audit link + repo links + collapsible DOM pipeline + Break-the-Pin drift <= 2px
  const domEl = p.locator("#dom-mapping");
  await domEl.scrollIntoViewIfNeeded();
  const unifiedModulesCount = await domEl.locator("[data-testid='unified-modules-grid'] > a, [data-testid='unified-modules-grid'] > div, [data-testid='unified-modules-grid'] > article").count();
  const flLiveLinks = await domEl.locator("a[href*='pre-release-auditor.vercel.app'][href*='url=']").count();
  const auditorRepoLinks = await domEl.locator("a[href*='github.com/Aspart7/pre-release-auditor']").count();
  const flRepoLinks = await domEl.locator("a[href*='github.com/Aspart7/funnellens']").count();
  assert(unifiedModulesCount >= 3 && flLiveLinks >= 1 && auditorRepoLinks >= 1 && flRepoLinks >= 1, `Unified modules/links missing: modules=${unifiedModulesCount}, live=${flLiveLinks}, auditor=${auditorRepoLinks}, fl=${flRepoLinks}`);
  const launcherInput = domEl.getByTestId("live-url-launcher-input");
  const launcherSubmit = domEl.getByTestId("live-url-launcher-submit");
  assert(await launcherInput.isVisible() && await launcherSubmit.isVisible(), "Live URL mini-launcher missing in #dom-mapping");
  await launcherInput.fill("github.com");
  const launcherHref = await launcherSubmit.getAttribute("href");
  assert(
    launcherHref && launcherHref.includes("pre-release-auditor.vercel.app/?url=https%3A%2F%2Fgithub.com"),
    `Unexpected mini-launcher href: ${launcherHref}`
  );
  await launcherInput.fill("https://temirlan-about.vercel.app");
  console.log("CHECK_LIVE_URL_MINI_LAUNCHER_OK:", launcherHref);
  const flDetails = domEl.getByTestId("funnellens-tech-details");
  assert(!(await flDetails.evaluate((el) => el.open)), "FunnelLens technical details should start collapsed");
  await flDetails.locator("summary").click();
  for (const w of [1280, 960, 703, 520, 390, 1280]) {
    await domEl.getByTestId("break-pin-slider").fill(String(w));
    await p.waitForTimeout(120);
    const driftAttr = await domEl.getByTestId("resizable-ledgerlane-frame").getAttribute("data-pin-drift");
    const drift = Number(driftAttr ?? "99");
    assert(drift <= 2, `Pin drift exceeded 2px at width ${w}: ${drift}`);
  }
  console.log("CHECK_BREAK_THE_PIN_DRIFT_OK");

  // Assert Decentrathon count-up + team vs contribution pills
  const decEl = p.locator("#decentrathon");
  await decEl.scrollIntoViewIfNeeded();
  await p.waitForTimeout(1100);
  const speedText = await decEl.getByTestId("decentrathon-speed-value").innerText();
  const vramText = await decEl.getByTestId("decentrathon-vram-value").innerText();
  assert(speedText === "1,72×" && vramText === "13,7×", `Unexpected Decentrathon counts: ${speedText} / ${vramText}`);
  const decKaggle = await decEl.locator("a[href*='kaggle.com/code/']").count();
  assert(decKaggle >= 1, `Expected Decentrathon public Kaggle link, got ${decKaggle}`);
  console.log("CHECK_DECENTRATHON_COUNTS:", speedText, vramText);

  // Assert Security Auditor F -> A+ 100 + live self-audit CTA
  const secEl = p.locator("#security-auditor");
  await secEl.scrollIntoViewIfNeeded();
  const secLiveCta = await secEl.locator("a[href*='pre-release-auditor.vercel.app'][href*='url=']").count();
  assert(secLiveCta >= 1, `Expected Security Auditor live self-audit CTA, got ${secLiveCta}`);
  await secEl.getByRole("tab", { name: /\/hardened/i }).click();
  await p.waitForTimeout(900);
  const finalScore = await secEl.getByTestId("auditor-gauge-score").innerText();
  const finalGrade = await secEl.getByTestId("auditor-gauge-grade").innerText();
  assert(finalScore === "100" && finalGrade.includes("A+"), `Unexpected Security gauge: ${finalScore} / ${finalGrade}`);
  console.log("CHECK_SECURITY_GAUGE:", finalScore, finalGrade);

  // Assert no "20+" misleading claim anywhere on RU/EN pages
  const has20PlusRu = await p.evaluate(() => document.body.innerText.includes("20+"));
  assert(!has20PlusRu, "Unexpected '20+' claim found in rendered text");

  // Assert GitHub Live & Fallback
  await p.goto(`${BASE_URL}/?lang=ru&simulateGithubError=1`, { waitUntil: "networkidle" });
  const fallbackSource = await p.locator("#engineering-activity").getAttribute("data-activity-source");
  const fallbackRows = await p.locator("#engineering-activity ul li").count();
  const hasUpdatedAt = (await p.getByTestId("activity-updated-at").count()) === 1;
  assert(fallbackSource === "snapshot" && fallbackRows >= 4 && hasUpdatedAt, `Fallback failed: ${fallbackSource}/${fallbackRows}/${hasUpdatedAt}`);
  console.log("CHECK_GITHUB_FALLBACK:", fallbackSource, fallbackRows, hasUpdatedAt);

  // Check EN preserves &lang=en on pre-release auditor link + EN caption on live Chromium capture + keyboard Back/Forward + reload
  await p.goto(`${BASE_URL}/?lang=en`, { waitUntil: "networkidle" });
  const enAuditorLinks = await p.locator("#hero-stage a[href*='pre-release-auditor.vercel.app'][href*='lang=en']").count();
  assert(enAuditorLinks >= 1, `Expected auditor link with lang=en on /?lang=en, got ${enAuditorLinks}`);
  const enCaptionText = await p.getByTestId("desktop-stand-ui-caption").innerText();
  assert(enCaptionText.includes("Live Chromium 1280×800"), `Expected EN live capture caption, got: ${enCaptionText}`);
  await p.keyboard.press("Tab");
  const activeTag = await p.evaluate(() => document.activeElement?.tagName || "");
  assert(activeTag === "A" || activeTag === "BUTTON", `Keyboard Tab failed to focus interactive element: ${activeTag}`);
  await p.getByTestId("hero-brief-cta").click();
  await p.waitForFunction(() => window.location.search.includes("view=brief"), { timeout: 6000 });
  assert(p.url().includes("view=brief"), "Hero brief CTA did not navigate to view=brief");
  await p.waitForTimeout(500);
  await p.goBack();
  await p.waitForFunction(() => !window.location.search.includes("view=brief"), { timeout: 6000 });
  assert(!p.url().includes("view=brief"), "Back button did not return from brief to portfolio");
  await p.waitForTimeout(300);
  await p.goForward();
  await p.waitForFunction(() => window.location.search.includes("view=brief"), { timeout: 6000 });
  assert(p.url().includes("view=brief"), "Forward button did not restore view=brief");
  await p.reload({ waitUntil: "networkidle" });
  assert(p.url().includes("view=brief") && p.url().includes("lang=en"), "Reload lost URL params");
  console.log("CHECK_EN_LANG_SYNC_AND_HISTORY: ok");

  // Assert Ctrl+K / button dialog + Escape restores focus to trigger
  await p.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
  const paletteTrigger = p.getByTestId("palette-trigger");
  await paletteTrigger.focus();
  await p.keyboard.press("Enter");
  await p.getByRole("dialog").waitFor({ state: "visible", timeout: 4000 });
  await p.keyboard.press("Escape");
  await p.getByRole("dialog").waitFor({ state: "hidden", timeout: 3000 });
  await p.waitForTimeout(100);
  const restoredFocusId = await p.evaluate(() => document.activeElement?.getAttribute("data-testid") || "");
  assert(restoredFocusId === "palette-trigger", `Escape did not restore focus to palette trigger: ${restoredFocusId}`);
  console.log("CHECK_PALETTE_FOCUS_RESTORE: ok");

  // Check /opengraph-image endpoint
  const ogRes = await fetch(`${BASE_URL}/opengraph-image`);
  assert(ogRes.status === 200 && (ogRes.headers.get("content-type") || "").includes("image/png"), `OG image failed: ${ogRes.status}`);
  console.log("CHECK_OPENGRAPH_IMAGE: 200 image/png");

  // Assert Recruiter Brief (?lang=en&view=brief direct route + hidden QR on screen + visible in print + 1-page A4 PDF)
  await p.goto(`${BASE_URL}/?lang=en&view=brief`, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const briefCheck = await p.evaluate(() => {
    const qrBox = document.querySelector("[data-testid='brief-qr-code']");
    const qrStyle = qrBox ? window.getComputedStyle(qrBox).display : "missing";
    const bodyText = document.body.innerText;
    return {
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      hasQrSvg: Boolean(document.querySelector("[data-testid='brief-qr-code'] svg")),
      qrScreenDisplay: qrStyle,
      has20Plus: bodyText.includes("20+"),
      hasPreReleaseFirst: bodyText.includes("Pre-Release Site Auditor"),
      hasUnifiedModules: Boolean(document.querySelector("[data-testid='featured-project-modules']")),
      hasMergedFunnelLensMention: bodyText.includes("FunnelLens"),
      hasCleanSecondaryGrid: !bodyText.includes("Web Security Headers Auditor") && bodyText.includes("Decentrathon 6.0") && bodyText.includes("Telegram Audit Archiver"),
      hasNewEnIntro: bodyText.includes("I build practical web apps and AI tools that help teams catch UX, form, and security issues before launch."),
      hasThreePlainCards:
        bodyText.includes("Scans any site in 5 sec: 1280×800 UX pins, OWASP A+ & form checks") &&
        bodyText.includes("Sped up AI model training by 1.72× and cut GPU memory by 13.7×") &&
        bodyText.includes("Shipped RU/EN/KK/ZH UI, Playwright E2E checks & clean PR history"),
      lang: document.documentElement.lang,
    };
  });
  assert(
    !briefCheck.overflow &&
      briefCheck.hasQrSvg &&
      briefCheck.qrScreenDisplay === "none" &&
      !briefCheck.has20Plus &&
      briefCheck.hasPreReleaseFirst &&
      briefCheck.hasUnifiedModules &&
      briefCheck.hasMergedFunnelLensMention &&
      briefCheck.hasCleanSecondaryGrid &&
      briefCheck.hasNewEnIntro &&
      briefCheck.hasThreePlainCards &&
      briefCheck.lang === "en",
    `Brief check failed: ${JSON.stringify(briefCheck)}`
  );
  await p.getByTestId("featured-project-details-toggle").click();
  assert(
    (await p.getByTestId("featured-project-details").innerText()).includes("Playwright") &&
      (await p.getByTestId("featured-project-details").innerText()).includes("Set-Cookie"),
    "Featured project expandable technical details missing Playwright/Set-Cookie"
  );
  assert(await p.locator("#brief-readiness").isVisible(), "Missing #brief-readiness bottom-left HR card");
  const topFactsCount = await p.getByTestId("brief-top-facts").locator("a, button").count();
  assert(topFactsCount === 3, `Expected 3 top facts in HR header, got ${topFactsCount}`);
  await p.getByTestId("brief-top-facts").locator("button").first().click();
  await p.waitForTimeout(300);
  assert(!p.url().includes("view=brief"), "HR Decentrathon fact jump did not switch to Portfolio");
  console.log("CHECK_BRIEF_EN_SCREEN:", JSON.stringify({ ...briefCheck, topFactsCount }));

  await p.goto(`${BASE_URL}/?lang=ru&view=brief`, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const pdfBuf = await p.pdf({ path: path.join(OUT_DIR, "brief-a4.pdf"), format: "A4", printBackground: true });
  const pageCount = (pdfBuf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
  assert(pageCount === 1, `Expected 1 A4 page, got ${pageCount}`);
  console.log("CHECK_BRIEF_A4_PDF_PAGES:", pageCount);

  // CV endpoints, 4 locales, 703px width, zero overflow
  for (const cv of ["Temirlan_Rakhym_CV_EN.pdf", "Temirlan_Rakhym_CV_RU.pdf"]) {
    const res = await fetch(`${BASE_URL}/cv/${cv}`);
    assert(res.status === 200, `CV ${cv} returned ${res.status}`);
  }
  for (const loc of ["ru", "en", "kk", "zh"]) {
    await p.goto(`${BASE_URL}/?lang=${loc}`, { waitUntil: "networkidle" });
    assert(!(await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), `Overflow in ${loc}`);
  }
  await p.setViewportSize({ width: 703, height: 900 });
  for (const q of ["/?lang=ru", "/?lang=ru&view=brief"]) {
    await p.goto(`${BASE_URL}${q}`, { waitUntil: "networkidle" });
    assert(!(await p.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), `703px overflow on ${q}`);
  }
  await desk.close();

  // Reduced-motion check: no canvas AND bars/gauges/values already in final visible state
  const redCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const rp = await redCtx.newPage();
  await rp.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
  assert((await rp.locator("[data-testid='hero-self-audit-canvas']").count()) === 0, "Canvas mounted under prefers-reduced-motion");
  const redState = await rp.evaluate(() => {
    const speedBar = document.querySelector("[data-testid='decentrathon-speed-bar']");
    const vramBar = document.querySelector("[data-testid='decentrathon-vram-bar']");
    const secCard = document.querySelector("#security-auditor .rounded-2xl");
    return {
      speedText: document.querySelector("[data-testid='decentrathon-speed-value']")?.textContent?.trim(),
      vramText: document.querySelector("[data-testid='decentrathon-vram-value']")?.textContent?.trim(),
      speedBarW: speedBar ? speedBar.getBoundingClientRect().width : 0,
      vramBarW: vramBar ? vramBar.getBoundingClientRect().width : 0,
      secOpacity: secCard ? window.getComputedStyle(secCard).opacity : "0",
    };
  });
  assert(
    redState.speedText === "1,72×" &&
      redState.vramText === "13,7×" &&
      redState.speedBarW > 10 &&
      redState.vramBarW > 5 &&
      redState.secOpacity === "1",
    `Reduced motion state not immediately visible/final: ${JSON.stringify(redState)}`
  );
  const redMobBefore = await rp.getByTestId("mobile-storage-counter").innerText();
  assert(redMobBefore.includes("0"), `Expected reduced motion mobile counter 0, got ${redMobBefore}`);
  await rp.getByTestId("mobile-toggle-after").click();
  const redMobAfter = await rp.getByTestId("mobile-storage-counter").evaluate((el) => ({
    text: el.textContent || "",
    hasPopClass: Boolean(el.querySelector(".counter-pop-in")),
  }));
  assert(
    redMobAfter.text.includes("1") && !redMobAfter.hasPopClass,
    `Reduced motion counter did not update instantaneously without animation class: ${JSON.stringify(redMobAfter)}`
  );
  console.log("CHECK_REDUCED_MOTION_FINAL_VISIBLE_STATE: true", JSON.stringify(redState));
  await redCtx.close();

  // Mobile 360 / 390 / 430 Portfolio full-scroll scenes + first CTA tap -> proof+toggle in viewport -> 0 -> 1 -> 0
  const mob = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const m = await mob.newPage();
  m.on("pageerror", (e) => errors.push(`mob pageerror: ${e.message}`));
  m.on("console", (l) => {
    if (l.type() === "error") errors.push(`mob console: ${l.text()}`);
  });
  for (const testW of [360, 390]) {
    await m.setViewportSize({ width: testW, height: 844 });
    await m.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
    assert(!(await m.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), `Mobile ${testW} Portfolio overflow`);
    await m.locator("[data-audit-target='cta · primary']").tap();
    await m.waitForTimeout(450);
    const inViewReport = await m.evaluate(() => {
      const stage = document.querySelector("[data-testid='mobile-proof-stage']");
      const toggle = document.querySelector("[data-testid='mobile-inline-toggle']");
      const counter = document.querySelector("[data-testid='mobile-storage-counter']");
      if (!stage || !toggle || !counter) return { ok: false, reason: "Missing mobile elements" };
      const tr = toggle.getBoundingClientRect();
      const cr = counter.getBoundingClientRect();
      return {
        ok: cr.top >= 0 && tr.bottom <= window.innerHeight + 2,
        counterTop: Math.round(cr.top),
        toggleBottom: Math.round(tr.bottom),
        counterText: counter.textContent?.trim(),
      };
    });
    assert(inViewReport.ok && inViewReport.counterText?.includes("60"), `Mobile ${testW} CTA did not bring proof+toggle into viewport: ${JSON.stringify(inViewReport)}`);

    await m.getByTestId("mobile-inline-toggle").tap();
    await m.waitForTimeout(250);
    const afterMobText = await m.getByTestId("mobile-storage-counter").innerText();
    assert(afterMobText.includes("100") && afterMobText.includes("OWASP 100/100"), `Mobile ${testW} 60->100 failed: ${afterMobText}`);

    await m.getByTestId("mobile-inline-toggle").tap();
    await m.waitForTimeout(250);
    const revertMobText = await m.getByTestId("mobile-storage-counter").innerText();
    assert(revertMobText.includes("60") && revertMobText.includes("OWASP 60/100"), `Mobile ${testW} 100->60 failed: ${revertMobText}`);
  }
  console.log("CHECK_MOBILE_360_390_CTA_TOGGLE_60_100_60: passed");
  await m.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
  const mobPinVisible = await m.locator("#hero-stage").getByRole("button", { name: /Grade C \(60\) → A\+ \(100\)\?/i }).isVisible();
  assert(mobPinVisible, "Mobile Pre-Release Auditor zoomed pin not visible");
  await m.locator("#hero-stage").getByRole("button", { name: /Grade C \(60\) → A\+ \(100\)\?/i }).tap();
  assert(await m.locator("#mobile-explained-card").isVisible(), "Mobile proof card did not open adjacent");
  await m.getByTestId("mobile-inline-toggle").tap();
  await m.waitForTimeout(300);
  assert((await m.getByTestId("mobile-storage-counter").innerText()).includes("OWASP 100/100"), "Mobile toggle did not reach OWASP 100/100");

  // FunnelLens on mobile: open technical details + switch tabs + width preset + frame visible
  const mobDom = m.locator("#dom-mapping");
  await mobDom.scrollIntoViewIfNeeded();
  await m.waitForTimeout(200);
  await mobDom.getByTestId("funnellens-tech-details").locator("summary").tap();
  await mobDom.getByRole("tab", { name: /Координаты/i }).tap();
  await mobDom.getByRole("button", { name: "390px" }).tap();
  await m.waitForTimeout(250);
  const mobFrameBox = await mobDom.getByTestId("resizable-ledgerlane-frame").boundingBox();
  assert(mobFrameBox && mobFrameBox.height > 120, "FunnelLens frame collapsed/invisible on mobile");
  await mobDom.getByRole("button", { name: "1280px" }).tap();

  // Decentrathon on mobile: both bars visible + tab toggle updates headline
  const mobDec = m.locator("#decentrathon");
  await mobDec.scrollIntoViewIfNeeded();
  await m.waitForTimeout(250);
  const barWidths = await mobDec.evaluate(() => ({
    speedW: document.querySelector("[data-testid='decentrathon-speed-bar']")?.getBoundingClientRect().width || 0,
    vramW: document.querySelector("[data-testid='decentrathon-vram-bar']")?.getBoundingClientRect().width || 0,
  }));
  assert(barWidths.speedW > 20 && barWidths.vramW > 5, `Decentrathon bars hidden on mobile: ${JSON.stringify(barWidths)}`);
  await mobDec.getByRole("tab", { name: /Видеопамять/i }).tap();
  assert((await mobDec.getByTestId("decentrathon-kpi-headline").innerText()).includes("13,7×"), "Decentrathon mobile tab failed");

  // Security Auditor on mobile: visible terminal + /hardened tap updates gauge to 100
  const mobSec = m.locator("#security-auditor");
  await mobSec.scrollIntoViewIfNeeded();
  await m.waitForTimeout(250);
  await mobSec.getByRole("tab", { name: /\/hardened/i }).tap();
  await m.waitForTimeout(900);
  assert((await mobSec.getByTestId("auditor-gauge-score").innerText()) === "100", "Mobile Security gauge failed to reach 100");

  // Timeline (6 certs incl. 2 Claude certs) & GitHub Activity (opacity=1) & Contacts on mobile + scroll back up
  const mobTimeline = m.locator("#timeline");
  await mobTimeline.scrollIntoViewIfNeeded();
  assert((await mobTimeline.locator("a[href*='academy.claude.com']").count()) === 1, "Missing Claude API cert in Portfolio");
  assert((await mobTimeline.locator("a[href*='ZF2VOVSV3M1S']").count()) === 1, "Missing Vanderbilt Claude Code cert in Portfolio");

  const mobActivity = m.locator("#engineering-activity");
  await mobActivity.scrollIntoViewIfNeeded();
  const actCheck = await mobActivity.evaluate(() => {
    const items = Array.from(document.querySelectorAll("#engineering-activity ul li"));
    return {
      count: items.length,
      allVisible: items.every((li) => window.getComputedStyle(li).opacity === "1"),
    };
  });
  assert(actCheck.count >= 4 && actCheck.allVisible, `Mobile GitHub activity visibility failed: ${JSON.stringify(actCheck)}`);
  await m.locator("#hero-stage").scrollIntoViewIfNeeded();
  console.log("CHECK_MOBILE_PORTFOLIO_ALL_SCENES: passed");

  // Verify 360px, 430px, and landscape orientation switch zero horizontal overflow
  for (const w of [360, 430]) {
    await m.setViewportSize({ width: w, height: 844 });
    await m.waitForTimeout(100);
    assert(!(await m.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), `Mobile Portfolio overflow at ${w}px`);
  }
  await m.setViewportSize({ width: 844, height: 390 });
  await m.waitForTimeout(120);
  assert(!(await m.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), "Landscape 844x390 Portfolio overflow");
  await m.setViewportSize({ width: 390, height: 844 });
  await m.waitForTimeout(100);
  assert(!(await m.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), "Portrait return 390x844 Portfolio overflow");

  await m.locator("header [aria-label='Переключить режим просмотра']").getByRole("button", { name: "HR" }).tap();
  await m.waitForTimeout(250);
  assert(!(await m.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth)), "Mobile 390 HR overflow");

  // Regression check: NO clipped cards/buttons/cert titles across 360, 390, 430 px x ALL 4 locales
  for (const width of [360, 390, 430]) {
    await m.setViewportSize({ width, height: 844 });
    for (const loc of ["ru", "en", "kk", "zh"]) {
      await m.goto(`${BASE_URL}/?lang=${loc}&view=brief`, { waitUntil: "networkidle" });
      await m.evaluate(() => document.fonts.ready);
      const boundsReport = await m.evaluate((vw) => {
        const docOverflow = document.documentElement.scrollWidth > document.documentElement.clientWidth;
        const violations = [];
        const targets = document.querySelectorAll(
          "main section, main article, main a, main button, main li, main p, main h1, main h2, main h3"
        );
        for (const el of targets) {
          const style = window.getComputedStyle(el);
          if (style.display === "none" || style.visibility === "hidden") continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.right > vw + 0.5 || r.left < -0.5) {
            violations.push({
              tag: el.tagName,
              text: (el.textContent || "").trim().slice(0, 45),
              left: Number(r.left.toFixed(1)),
              right: Number(r.right.toFixed(1)),
              vw,
            });
          }
        }
        const certLinks = document.querySelectorAll("#brief-certificates a");
        const certViolations = [];
        for (const certA of certLinks) {
          const r = certA.getBoundingClientRect();
          if (r.right > vw + 0.5 || certA.scrollWidth > certA.clientWidth + 1) {
            certViolations.push({ type: "link", text: (certA.textContent || "").trim().slice(0, 40) });
          }
          const titleP = certA.querySelector("p");
          if (titleP) {
            const cs = window.getComputedStyle(titleP);
            if (cs.textOverflow === "ellipsis" || titleP.scrollWidth > titleP.clientWidth + 1) {
              certViolations.push({
                type: "title",
                text: (titleP.textContent || "").trim(),
                scrollW: titleP.scrollWidth,
                clientW: titleP.clientWidth,
              });
            }
          }
        }
        return { docOverflow, violations, certViolations, certCount: certLinks.length };
      }, width);
      assert(!boundsReport.docOverflow, `HR doc overflow at ${width}px (${loc})`);
      assert(
        boundsReport.violations.length === 0,
        `HR element clipping at ${width}px (${loc}): ${JSON.stringify(boundsReport.violations.slice(0, 3))}`
      );
      assert(
        boundsReport.certCount === 6 && boundsReport.certViolations.length === 0,
        `HR cert clipping at ${width}px (${loc}): ${JSON.stringify(boundsReport.certViolations)}`
      );
    }
  }
  console.log("CHECK_HR_MOBILE_BOUNDS_360_390_430_4LOCALES: passed");
  await mob.close();

  // Clipboard denial fallback test
  const clipCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await clipCtx.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: () => Promise.reject(new Error("Permission denied")) },
    });
  });
  const cp = await clipCtx.newPage();
  await cp.goto(`${BASE_URL}/?lang=ru`, { waitUntil: "networkidle" });
  await cp.locator("#hero-stage button", { hasText: "tamerlanrakhim135@gmail.com" }).click();
  await cp.getByTestId("manual-copy-fallback").waitFor({ state: "visible", timeout: 3000 });
  const fallbackVal = await cp.getByTestId("manual-copy-fallback").locator("input").inputValue();
  assert(fallbackVal === "tamerlanrakhim135@gmail.com", `Clipboard fallback value mismatch: ${fallbackVal}`);
  console.log("CHECK_CLIPBOARD_FALLBACK: ok");
  await clipCtx.close();
} finally {
  await browser.close();
}

console.log(`V5_VERIFICATION_PASSED ERRORS=${errors.length}`);
if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
