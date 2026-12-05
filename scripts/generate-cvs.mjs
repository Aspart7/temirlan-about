import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const playwrightPath =
  process.env.PLAYWRIGHT_PATH ||
  "C:\\Users\\gimeK\\.gemini\\antigravity\\scratch\\pre-release-auditor\\node_modules\\playwright-core";
const { chromium } = require(playwrightPath);

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "cv");
fs.mkdirSync(OUT_DIR, { recursive: true });

const avatarB64 = fs.readFileSync(path.join(ROOT, "public", "avatar.jpg")).toString("base64");
const avatarSrc = `data:image/jpeg;base64,${avatarB64}`;

const CVS = [
  {
    file: "Temirlan_Rakhym_CV_RU.pdf",
    lang: "ru",
    name: "ТЕМИРЛАН РАХЫМ",
    role: "Стажёр / Junior · AI Product, Frontend (Next.js / React) & AppSec",
    metaLine: "Астана (UTC+5) · Удалённо / гибко 20–30 ч/нед (совмещаю с учёбой) · Старт сразу",
    contacts: [
      { label: "+7 707 733 77 38", href: "tel:+77077337738" },
      { label: "tamerlanrakhim135@gmail.com", href: "mailto:tamerlanrakhim135@gmail.com" },
      { label: "t.me/yobxes", href: "https://t.me/yobxes" },
      { label: "github.com/Aspart7", href: "https://github.com/Aspart7" },
      { label: "temirlan-about.vercel.app", href: "https://temirlan-about.vercel.app" },
    ],
    sections: {
      summaryTitle: "О СЕБЕ",
      summary:
        "Студент 3 курса Astana IT University (Кибербезопасность, обучение на английском, B2). Не ограничиваюсь теорией — быстро собираю рабочие веб-продукты и AI-инструменты, которые можно открыть в браузере и проверить в деле. Уверенно пишу на Next.js 15, TypeScript и Python, работаю с Claude Code / API, Playwright-автотестами и веб-безопасностью (OWASP A+), привык к коротким проверяемым PR.",
      projectsTitle: "КЛЮЧЕВЫЕ ПРОЕКТЫ",
      experienceTitle: "ОПЫТ РАБОТЫ",
      educationTitle: "ОБРАЗОВАНИЕ",
      skillsTitle: "ТЕХНИЧЕСКИЕ НАВЫКИ",
      certsTitle: "ПОДТВЕРЖДЁННЫЕ СЕРТИФИКАТЫ",
      languagesTitle: "ЯЗЫКИ И ВНЕ КОДА",
    },
    projects: [
      {
        title: "Pre-Release Site Auditor (3-в-1)",
        stack: "Next.js 15 · TypeScript · Playwright · Chromium · OWASP",
        rightLinks: [
          { label: "Живое демо ↗", href: "https://pre-release-auditor.vercel.app" },
          { label: "GitHub ↗", href: "https://github.com/Aspart7/pre-release-auditor" },
        ],
        bullets: [
          "Объединил три своих инструмента (UX-разбор FunnelLens, сканер безопасности и E2E-проверку форм) в единый продакшен-сервис на Vercel.",
          "За 5 секунд открывает любой URL в headless Chromium (1280×800), ставит UX-подсказки по реальным DOM-координатам, оценивает заголовки по OWASP (Grade A+..F) и даёт готовые фиксы.",
          "Проверяет реальное сохранение заявок в БД (0 → 1) и контракт API; защищён от SSRF; покрыт 26 автотестами Vitest/Playwright.",
        ],
      },
      {
        title: "Decentrathon 6.0 — AI Engineering by Soup (Команда Toak)",
        stack: "Python · PyTorch · QLoRA · Triton GPU",
        rightLinks: [{ label: "Kaggle Notebook ↗", href: "https://www.kaggle.com/code/nurislam2288/notebook4a84f30179" }],
        bullets: [
          "Крупнейший хакатон Казахстана (Astana Hub, 30–31 окт 2026; сертификат HCK-2026-Z63MNW94). Ускорили обучение модели Qwen2 в 1,72× (90.6с → 52.8с) и снизили пиковую видеопамять в 13,7× (~1 ГБ вместо 14,3 ГБ) на Kaggle T4 (10/10 проверок при сохранении качества).",
        ],
      },
      {
        title: "Telegram Audit Archiver & Мультиязычное портфолио",
        stack: "Python · Docker · SQLite · i18n (4 языка)",
        rightLinks: [
          { label: "Archiver ↗", href: "https://github.com/Aspart7/telegram-audit-archiver" },
          { label: "Портфолио PRs ↗", href: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr" },
        ],
        bullets: [
          "Telegram-бот аудита правок/удалений в чатах с потокобезопасным SQLite, автоочисткой (TTL), non-root Docker и 4 unittest; также реализовал портфолио на 4 языках (RU/EN/KK/ZH) с Playwright E2E-проверкой вёрстки.",
        ],
      },
    ],
    experience: [
      {
        title: "Стажёр IT-поддержки и AI-проектов — ТОО «Колледж управления», Астана",
        period: "Лето 2026",
        bullets: [
          "Обслуживал 10+ рабочих станций Windows и корпоративные аккаунты LLM в учебной AI-лаборатории.",
          "Систематизировал таблицы успеваемости и помогал преподавателям автоматизировать подготовку учебных силлабусов.",
        ],
      },
    ],
    education: [
      {
        school: "Astana IT University (AITU) — Бакалавриат «Кибербезопасность» (обучение на англ.)",
        period: "2024 – 2027 (3 курс)",
      },
      {
        school: "Astana International University (AIU) × UIBE (Пекин) — Double-Degree, перевод в AITU",
        period: "2023 – 2024 (1 курс)",
      },
      {
        school: "Астана «Білім-Инновация» лицейі (БИЛ) — Профильный STEM, англ.",
        period: "Выпуск 2023",
      },
    ],
    skills: [
      { label: "Веб и Frontend", items: "Next.js 15, React, TypeScript, Tailwind CSS, HTML5/CSS3, мультиязычность (RU/EN/KK/ZH)" },
      { label: "AI и автоматизация", items: "Claude Code, Claude API, MCP, Gemini API, Playwright E2E, Vitest, PyTorch / QLoRA" },
      { label: "Бэкенд, Dev и ИБ", items: "Python 3, SQLite, Docker, Git / GitHub PR, Vercel, OWASP Top 10, CSP/HSTS, Burp Suite, Linux" },
    ],
    certs: [
      { title: "Building with the Claude API", org: "Claude Academy · Нояб 2026", href: "https://academy.claude.com/verify/2f8a615116ee39c63bb5ec7b3238f6ad" },
      { title: "Claude Code: Software Eng. with AI Agents", org: "Vanderbilt / Coursera · Нояб 2026", href: "https://coursera.org/verify/BAJMOLF8YQX7" },
      { title: "Network Security", org: "Cisco Networking Academy · Нояб 2026", href: "https://www.netacad.com/certificates?issuanceId=98ef2678-d88e-4af1-a91f-44708fe039f2" },
      { title: "Assets, Threats, and Vulnerabilities", org: "Google / Coursera · Нояб 2026", href: "https://coursera.org/verify/M3GBX7YWQJAW" },
      { title: "Ethical Hacking & CompTIA PenTest+ V3", org: "Packt / Coursera · Окт 2026", href: "https://coursera.org/verify/B4UOC0KV9HDH" },
      { title: "Intro to Cybersecurity Tools & Cyberattacks", org: "IBM / Coursera · Окт 2026", href: "https://coursera.org/verify/ZF2VOVSV3M1S" },
    ],
    verifyWord: "Проверить ↗",
    languagesText: "Русский (Родной, C2) · Казахский (Продвинутый, C1) · Английский (B2) · Китайский (базовый, AIU/UIBE)",
    beyondText: "Сборные AITU по баскетболу и армрестлингу · интересы: продуктовый UX, локализация и AI-агенты в разработке.",
  },
  {
    file: "Temirlan_Rakhym_CV_EN.pdf",
    lang: "en",
    name: "TEMIRLAN RAKHYM",
    role: "Intern / Junior · AI Product, Frontend (Next.js / React) & AppSec",
    metaLine: "Astana, KZ (UTC+5) · Remote / flexible 20–30 hrs/wk (fits 3rd-year study) · Immediate start",
    contacts: [
      { label: "+7 707 733 77 38", href: "tel:+77077337738" },
      { label: "tamerlanrakhim135@gmail.com", href: "mailto:tamerlanrakhim135@gmail.com" },
      { label: "t.me/yobxes", href: "https://t.me/yobxes" },
      { label: "github.com/Aspart7", href: "https://github.com/Aspart7" },
      { label: "temirlan-about.vercel.app", href: "https://temirlan-about.vercel.app/?lang=en" },
    ],
    sections: {
      summaryTitle: "PROFILE",
      summary:
        "3rd-year Cybersecurity undergraduate at Astana IT University (English-taught, B2). Focused on turning ideas into live, testable browser products rather than stopping at theory. Comfortable shipping features with Next.js 15, TypeScript, Python, Claude Code / API, Playwright E2E tests, and OWASP A+ web security via clean PRs.",
      projectsTitle: "KEY PROJECTS",
      experienceTitle: "EXPERIENCE",
      educationTitle: "EDUCATION",
      skillsTitle: "TECHNICAL SKILLS",
      certsTitle: "VERIFIED CERTIFICATES",
      languagesTitle: "LANGUAGES & BEYOND CODE",
    },
    projects: [
      {
        title: "Pre-Release Site Auditor (Unified 3-in-1)",
        stack: "Next.js 15 · TypeScript · Playwright · Chromium · OWASP",
        rightLinks: [
          { label: "Live Studio ↗", href: "https://pre-release-auditor.vercel.app/?lang=en" },
          { label: "GitHub ↗", href: "https://github.com/Aspart7/pre-release-auditor" },
        ],
        bullets: [
          "Merged three earlier tools (FunnelLens UX audit, OWASP header scanner, and E2E form checker) into one live Vercel web platform.",
          "Renders any URL in headless Chromium (1280×800) within 5 seconds, places DOM-anchored UX pins, grades OWASP headers (A+..F), and provides copy-ready Next.js/Nginx fixes.",
          "Verifies database lead persistence (0 → 1) and API contract safety with SSRF protection; covered by 26 Vitest/Playwright checks.",
        ],
      },
      {
        title: "Decentrathon 6.0 — AI Engineering by Soup (Team Toak)",
        stack: "Python · PyTorch · QLoRA · Triton GPU",
        rightLinks: [{ label: "Kaggle Notebook ↗", href: "https://www.kaggle.com/code/nurislam2288/notebook4a84f30179" }],
        bullets: [
          "Kazakhstan's largest hackathon (Astana Hub, Oct 30–31, 2026; Certificate HCK-2026-Z63MNW94). Sped up Qwen2 QLoRA training by 1.72× (90.6s → 52.8s) and reduced peak VRAM by 13.7× (14,345 → 1,045 MiB) on Kaggle T4 (10/10 harness checks passed).",
        ],
      },
      {
        title: "Telegram Audit Archiver & 4-Language Portfolio",
        stack: "Python · Docker · SQLite · i18n (RU/EN/KK/ZH)",
        rightLinks: [
          { label: "Archiver ↗", href: "https://github.com/Aspart7/telegram-audit-archiver" },
          { label: "Portfolio PRs ↗", href: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr" },
        ],
        bullets: [
          "Containerized Telegram bot logging message edits/deletions to thread-safe SQLite with TTL pruning, non-root Dockerfile & 4 unit tests; also shipped a 4-locale Next.js portfolio with full Playwright layout & A4 verification.",
        ],
      },
    ],
    experience: [
      {
        title: "IT Support & AI Projects Intern — College of Management LLP, Astana",
        period: "Summer 2026",
        bullets: [
          "Maintained 10+ Windows workstations and corporate LLM workspace accounts in an on-site AI lab.",
          "Organized student grade datasets and helped instructors automate course syllabi workflows.",
        ],
      },
    ],
    education: [
      {
        school: "Astana IT University (AITU) — B.S. in Cybersecurity (English-taught)",
        period: "2024 – 2027 (3rd Year)",
      },
      {
        school: "Astana International University (AIU) × UIBE (Beijing) — Double-Degree, transferred to AITU",
        period: "2023 – 2024 (1st Year)",
      },
      {
        school: "Astana Bilim-Innovation Lyceum for Gifted Boys (BIL) — STEM, English-taught",
        period: "Class of 2023",
      },
    ],
    skills: [
      { label: "Web & Frontend", items: "Next.js 15, React, TypeScript, Tailwind CSS, HTML5/CSS3, i18n (RU/EN/KK/ZH)" },
      { label: "AI & Automation", items: "Claude Code, Claude API, MCP, Gemini API, Playwright E2E, Vitest, PyTorch / QLoRA" },
      { label: "Backend & Security", items: "Python 3, SQLite, Docker, Git / GitHub PRs, Vercel, OWASP Top 10, CSP/HSTS, Burp Suite, Linux" },
    ],
    certs: [
      { title: "Building with the Claude API", org: "Claude Academy · Nov 2026", href: "https://academy.claude.com/verify/2f8a615116ee39c63bb5ec7b3238f6ad" },
      { title: "Claude Code: Software Eng. with AI Agents", org: "Vanderbilt / Coursera · Nov 2026", href: "https://coursera.org/verify/BAJMOLF8YQX7" },
      { title: "Network Security", org: "Cisco Networking Academy · Nov 2026", href: "https://www.netacad.com/certificates?issuanceId=98ef2678-d88e-4af1-a91f-44708fe039f2" },
      { title: "Assets, Threats, and Vulnerabilities", org: "Google / Coursera · Nov 2026", href: "https://coursera.org/verify/M3GBX7YWQJAW" },
      { title: "Ethical Hacking & CompTIA PenTest+ V3", org: "Packt / Coursera · Oct 2026", href: "https://coursera.org/verify/B4UOC0KV9HDH" },
      { title: "Intro to Cybersecurity Tools & Cyberattacks", org: "IBM / Coursera · Oct 2026", href: "https://coursera.org/verify/ZF2VOVSV3M1S" },
    ],
    verifyWord: "Verify ↗",
    languagesText: "Russian (Native, C2) · Kazakh (Advanced, C1) · English (Upper-Intermediate, B2) · Chinese (Elementary, AIU/UIBE)",
    beyondText: "AITU Varsity Basketball & Arm Wrestling Teams · interests: product UX, multi-locale UI & AI coding agents.",
  },
];

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderHtml(cv) {
  return `<!doctype html>
<html lang="${cv.lang}">
<head>
<meta charset="utf-8" />
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 210mm;
    font-family: "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, sans-serif;
    color: #111827;
    background: #FFFFFF;
    font-size: 9pt;
    line-height: 1.32;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  a { color: #B45309; text-decoration: none; font-weight: 600; }
  .banner {
    background: linear-gradient(135deg, #0D1321 0%, #151F34 100%);
    color: #F4F0E8;
    padding: 13px 20px;
    border-bottom: 3px solid #FFB45B;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }
  .banner-left { flex: 1; min-width: 0; }
  .banner h1 {
    font-size: 19pt;
    font-weight: 800;
    letter-spacing: 0.02em;
    line-height: 1.1;
    color: #FFFFFF;
  }
  .banner .role {
    margin-top: 3px;
    font-size: 9.6pt;
    font-weight: 600;
    color: #FFB45B;
  }
  .banner .meta {
    margin-top: 3px;
    font-size: 8.2pt;
    color: #CBD5E1;
  }
  .banner .contacts {
    margin-top: 5px;
    display: flex;
    flex-wrap: wrap;
    gap: 4px 10px;
    font-size: 8.1pt;
  }
  .banner .contacts a {
    color: #F8FAFC;
    font-weight: 500;
    border-bottom: 1px dotted rgba(255, 180, 91, 0.55);
  }
  .avatar {
    width: 62px;
    height: 76px;
    border-radius: 8px;
    object-fit: cover;
    object-position: top;
    border: 1.5px solid rgba(255, 180, 91, 0.75);
    flex-shrink: 0;
  }
  .body {
    padding: 10px 20px 10px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .sec-title {
    font-size: 8.5pt;
    font-weight: 800;
    letter-spacing: 0.07em;
    color: #0D1321;
    border-bottom: 1.5px solid #E5E7EB;
    padding-bottom: 2px;
    margin-bottom: 4px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .sec-title::before {
    content: "";
    display: inline-block;
    width: 7px;
    height: 7px;
    border-radius: 2px;
    background: #F59E0B;
  }
  .summary {
    font-size: 8.7pt;
    color: #1F2937;
    line-height: 1.34;
  }
  .proj {
    margin-bottom: 5.5px;
  }
  .proj:last-child { margin-bottom: 0; }
  .proj-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
  }
  .proj-title {
    font-size: 9.2pt;
    font-weight: 700;
    color: #0F172A;
  }
  .proj-stack {
    font-size: 8pt;
    font-weight: 600;
    color: #6B7280;
    margin-left: 4px;
  }
  .proj-links {
    font-size: 7.9pt;
    white-space: nowrap;
    display: flex;
    gap: 8px;
  }
  ul {
    padding-left: 14px;
    margin-top: 2px;
  }
  li {
    font-size: 8.4pt;
    color: #1F2937;
    margin-bottom: 1.5px;
    line-height: 1.28;
  }
  .edu-row {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 8.45pt;
    margin-bottom: 2px;
  }
  .edu-row strong { font-weight: 600; color: #111827; }
  .edu-period { font-size: 8pt; color: #4B5563; white-space: nowrap; }
  .skill-row {
    font-size: 8.4pt;
    margin-bottom: 2px;
    color: #1F2937;
  }
  .skill-row strong { color: #0F172A; }
  .certs-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3px 12px;
  }
  .cert-item {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 6px;
    font-size: 8pt;
    padding: 2.5px 6px;
    background: #F8FAFC;
    border: 1px solid #E2E8F0;
    border-radius: 4px;
  }
  .cert-name { font-weight: 600; color: #0F172A; }
  .cert-org { color: #4B5563; font-size: 7.4pt; }
  .footer-box {
    background: #FFFBF2;
    border: 1px solid #FDE68A;
    border-radius: 6px;
    padding: 5.5px 9px;
    font-size: 8.2pt;
    color: #1F2937;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
</style>
</head>
<body>
  <header class="banner">
    <div class="banner-left">
      <h1>${esc(cv.name)}</h1>
      <div class="role">${esc(cv.role)}</div>
      <div class="meta">${esc(cv.metaLine)}</div>
      <div class="contacts">
        ${cv.contacts.map((c) => `<a href="${esc(c.href)}">${esc(c.label)}</a>`).join("")}
      </div>
    </div>
    <img class="avatar" src="${avatarSrc}" alt="Temirlan Rakhym" />
  </header>

  <main class="body">
    <section>
      <div class="sec-title">${esc(cv.sections.summaryTitle)}</div>
      <p class="summary">${esc(cv.sections.summary)}</p>
    </section>

    <section>
      <div class="sec-title">${esc(cv.sections.projectsTitle)}</div>
      ${cv.projects
        .map(
          (p) => `
        <div class="proj">
          <div class="proj-head">
            <div>
              <span class="proj-title">${esc(p.title)}</span>
              <span class="proj-stack">· ${esc(p.stack)}</span>
            </div>
            <div class="proj-links">
              ${p.rightLinks.map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`).join("")}
            </div>
          </div>
          <ul>
            ${p.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </div>`
        )
        .join("")}
    </section>

    <section>
      <div class="sec-title">${esc(cv.sections.experienceTitle)}</div>
      ${cv.experience
        .map(
          (e) => `
        <div class="proj">
          <div class="proj-head">
            <span class="proj-title">${esc(e.title)}</span>
            <span class="edu-period">${esc(e.period)}</span>
          </div>
          <ul>
            ${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </div>`
        )
        .join("")}
    </section>

    <section>
      <div class="sec-title">${esc(cv.sections.educationTitle)}</div>
      ${cv.education
        .map(
          (ed) => `
        <div class="edu-row">
          <strong>${esc(ed.school)}</strong>
          <span class="edu-period">${esc(ed.period)}</span>
        </div>`
        )
        .join("")}
    </section>

    <section>
      <div class="sec-title">${esc(cv.sections.skillsTitle)}</div>
      ${cv.skills
        .map(
          (s) => `<div class="skill-row"><strong>${esc(s.label)}:</strong> ${esc(s.items)}</div>`
        )
        .join("")}
    </section>

    <section>
      <div class="sec-title">${esc(cv.sections.certsTitle)}</div>
      <div class="certs-grid">
        ${cv.certs
          .map(
            (c) => `
          <div class="cert-item">
            <div>
              <div class="cert-name">${esc(c.title)}</div>
              <div class="cert-org">${esc(c.org)}</div>
            </div>
            <a href="${esc(c.href)}">${esc(cv.verifyWord)}</a>
          </div>`
          )
          .join("")}
      </div>
    </section>

    <section>
      <div class="sec-title">${esc(cv.sections.languagesTitle)}</div>
      <div class="footer-box">
        <div><strong>${cv.lang === "ru" ? "Языки:" : "Languages:"}</strong> ${esc(cv.languagesText)}</div>
        <div><strong>${cv.lang === "ru" ? "Вне кода:" : "Beyond code:"}</strong> ${esc(cv.beyondText)}</div>
      </div>
    </section>
  </main>
</body>
</html>`;
}

async function main() {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });

  try {
    const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
    for (const cv of CVS) {
      await page.setContent(renderHtml(cv), { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      const outPath = path.join(OUT_DIR, cv.file);
      const buf = await page.pdf({
        path: outPath,
        format: "A4",
        printBackground: true,
        preferCSSPageSize: true,
      });
      const pages = (buf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
      console.log(`GENERATED_CV: ${cv.file} | bytes=${buf.length} | pages=${pages}`);
      if (pages !== 1) {
        throw new Error(`${cv.file} rendered ${pages} pages, expected 1!`);
      }
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
