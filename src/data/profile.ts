export type Locale = "ru" | "en" | "kk" | "zh";
export type ViewMode = "portfolio" | "brief";
export type CvLang = "ru" | "en";

export const LOCALES: { code: Locale; label: string; native: string }[] = [
  { code: "ru", label: "RU", native: "Русский" },
  { code: "en", label: "EN", native: "English" },
  { code: "kk", label: "KK", native: "Қазақша" },
  { code: "zh", label: "ZH", native: "中文" },
];

export const PUBLIC_PORTFOLIO_ORIGIN = "https://temirlan-about.vercel.app";
export const LIVE_FUNNELLENS_URL = "https://funnellens-pied.vercel.app";
export const LIVE_PRE_RELEASE_URL = "https://pre-release-auditor.vercel.app";
export const PRE_RELEASE_REPO_URL = "https://github.com/Aspart7/pre-release-auditor";
export const DECENTRATHON_KAGGLE_URL = "https://www.kaggle.com/code/nurislam2288/notebook4a84f30179";
export const DECENTRATHON_SLIDES_URL =
  "https://drive.google.com/file/d/1scX_kIQ2XSoXJDWZGRUHJNJCxDhSF_8s/view?usp=sharing";
export const DECENTRATHON_VIDEO_URL =
  "https://drive.google.com/file/d/1fIw4ifkM49fRPohOV21Fx_OzxS929F3X/view?usp=sharing";

export function buildDeepLinkReportUrl(locale: Locale): string {
  return `${LIVE_FUNNELLENS_URL}/audit/ledgerlane?lang=${locale}&issue=friction.fields`;
}

export function buildLiveSelfAuditUrl(locale: Locale = "ru"): string {
  const auditLang = locale === "en" ? "en" : "ru";
  return `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=${auditLang}`;
}

export const LIVE_PROOF_LABELS: Record<
  Locale,
  {
    liveUrlBtn: string;
    liveUxBtn: string;
    liveSecurityBtn: string;
    kaggleLabel: string;
    slidesLabel: string;
    videoLabel: string;
    privateRepoNote: string;
  }
> = {
  ru: {
    liveUrlBtn: "Живой аудит любого URL (Chromium + A+)",
    liveUxBtn: "Открыть живой 1280×800 UX-аудит",
    liveSecurityBtn: "Проверить сайт вживую (Grade A+)",
    kaggleLabel: "Kaggle Notebook",
    slidesLabel: "Презентация",
    videoLabel: "Демо-видео",
    privateRepoNote: "Репозиторий команды Toak (hack-4e97f335-toak) приватный; код подтверждён ноутбуком и презентацией.",
  },
  en: {
    liveUrlBtn: "Live URL Audit (Chromium + Grade A+)",
    liveUxBtn: "Run live 1280×800 UX pin audit",
    liveSecurityBtn: "Run Live OWASP Scan (Grade A+)",
    kaggleLabel: "Kaggle Notebook",
    slidesLabel: "Slides",
    videoLabel: "Demo Video",
    privateRepoNote: "Team Toak repo (hack-4e97f335-toak) is private; reproduced via public Kaggle notebook & slides.",
  },
  kk: {
    liveUrlBtn: "Кез келген URL тікелей аудиті (Chromium + A+)",
    liveUxBtn: "Тікелей 1280×800 UX пин аудитін ашу",
    liveSecurityBtn: "Сайтты тікелей тексеру (Grade A+)",
    kaggleLabel: "Kaggle Notebook",
    slidesLabel: "Презентация",
    videoLabel: "Демо-видео",
    privateRepoNote: "Team Toak репозиторийі (hack-4e97f335-toak) жабық; Kaggle ноутбугы мен слайдтар ашық.",
  },
  zh: {
    liveUrlBtn: "任意 URL 实时 Chromium + A+ 审计",
    liveUxBtn: "运行实时 1280×800 UX 图钉审计",
    liveSecurityBtn: "运行实时安全扫描 (Grade A+)",
    kaggleLabel: "Kaggle 笔记本",
    slidesLabel: "演示文稿",
    videoLabel: "演示视频",
    privateRepoNote: "Toak 战队仓库 (hack-4e97f335-toak) 为私有，结果由公开 Kaggle 与演讲稿复现验证。",
  },
};

export function buildPreReleaseDemoUrl(
  tab: "logic" | "security" | "params" = "logic",
  version: "original" | "fixed" = "original",
  locale: Locale = "ru"
): string {
  const auditLang = locale === "en" ? "en" : "ru";
  return `${LIVE_PRE_RELEASE_URL}/?demo=1&tab=${tab}&version=${version}&lang=${auditLang}`;
}

export function getCvPath(cvLang: CvLang): string {
  return cvLang === "en"
    ? "/cv/Temirlan_Rakhym_CV_EN.pdf"
    : "/cv/Temirlan_Rakhym_CV_RU.pdf";
}

export function getDefaultCvLang(locale: Locale): CvLang {
  return locale === "en" || locale === "zh" ? "en" : "ru";
}

export interface PinStepItem {
  id: "element" | "coords" | "pin";
  stepNumber: string;
  label: string;
  title: string;
  description: string;
  codeRef: string;
  calloutTitle: string;
  calloutValue: string;
}

export interface SecurityFinding {
  id: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "FAIL" | "WARN" | "PASS";
  title: string;
  owaspRef: string;
  evidence: string;
  remediation: string;
  fixHeader: string;
}

export interface TimelineEntry {
  period: string;
  kind: "experience" | "project" | "education";
  kindLabel: string;
  title: string;
  org: string;
  summary: string;
  repoUrl?: string;
  repoLabel?: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export interface ProofFactItem {
  label: string;
  value: string;
  href: string;
}

export interface VacancyFitRow {
  requirement: string;
  proofLabel: string;
  proofHref: string;
  note: string;
}

export interface BriefProjectItem {
  id: string;
  title: string;
  period: string;
  badge: string;
  modules?: string[];
  oneLineContribution: string;
  teamContext?: string;
  proofLabel: string;
  proofUrl: string;
  secondaryProofLabel?: string;
  secondaryProofUrl?: string;
  details: string[];
}

export interface BriefExperienceItem {
  id: string;
  title: string;
  org: string;
  period: string;
  summary: string;
  proofLabel?: string;
  proofUrl?: string;
  details: string[];
}

export interface BriefSkillGroup {
  title: string;
  items: string;
  provenIn: string;
}

export interface LocaleContent {
  nav: {
    projects: string;
    experience: string;
    contacts: string;
    funnellens: string;
    activity: string;
    domPipeline: string;
    decentrathon: string;
    security: string;
    timeline: string;
    briefKeyProjects: string;
    briefExperience: string;
    briefSkills: string;
    briefEducation: string;
    cmdHint: string;
    reduceMotion: string;
    reduceMotionActive: string;
    langSwitcherLabel: string;
    manualCopyLabel: string;
    manualCopyCloseLabel: string;
  };
  modeSwitch: {
    ariaLabel: string;
    portfolioLabel: string;
    portfolioShort: string;
    briefLabel: string;
    briefShort: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    intro: string;
    introMobile: string;
    ctaPrimary: string;
    ctaTelegram: string;
    ctaBrief: string;
    ctaGithub: string;
    ctaCopyEmail: string;
    copiedEmail: string;
    copiedTelegram: string;
    location: string;
    layerScreen: string;
    layerDom: string;
    layerNote: string;
    pinCtaHint: string;
  };
  activity: {
    eyebrow: string;
    title: string;
    subtitle: string;
    liveBadge: string;
    fallbackBadge: string;
    clockLabel: string;
    telegramStatus: string;
    viewCommit: string;
  };
  preReleaseDemo: {
    projectName: string;
    browserUrl: string;
    layerScreen: string;
    layerDom: string;
    layerNote: string;
    pinQuestion: string;
    beforeBadge: string;
    afterBadge: string;
    beforeStateLabel: string;
    afterStateLabel: string;
    uiShownLabel: string;
    runSourceNote: string;
    standUiCaption: string;
    headlineBefore: string;
    headlineAfter: string;
    subtitleBefore: string;
    subtitleAfter: string;
    traceSequence: string;
    idleHint: string;
    toggleToAfterLabel: string;
    toggleToBeforeLabel: string;
    compactBeforeLabel: string;
    compactAfterLabel: string;
    storageCounterLabel: string;
    openFullReportLabel: string;
    tabSecurityLabel: string;
    tabParamsLabel: string;
    detailsToggleLabel: string;
    howItWorksLabel: string;
    repoLabel: string;
    mobileBannerText: string;
    mobileFormTitle: string;
    caseChain: {
      task: string;
      action: string;
      check: string;
      code: string;
    };
  };
  funnelDemo: {
    eyebrow: string;
    title: string;
    leadSentence: string;
    zeroAuthTag: string;
    modeOriginal: string;
    modeFixed: string;
    pinQuestion: string;
    ruleBadge: string;
    explanationTitle: string;
    explanationBody: string;
    showFixBtn: string;
    showOriginalBtn: string;
    wipeSliderLabel: string;
    originalBadge: string;
    fixedBadge: string;
    phoneLabel: string;
    phoneValue: string;
    emailLabel: string;
    emailValue: string;
    emailHelper: string;
    ctaBefore: string;
    ctaAfter: string;
    openFullReport: string;
    openLiveApp: string;
    githubRepo: string;
    howPinLandsLink: string;
    idleHint: string;
    technicalDetailsToggle: string;
    beforeStateLabel: string;
    afterStateLabel: string;
    afterResultSummary: string;
    pinStepsHeading: string;
    pinStepsSubheading: string;
    breakPinTitle: string;
    breakPinHint: string;
    widthSliderLabel: string;
    pinLockedBadge: string;
    pinSteps: PinStepItem[];
    caseChain: {
      task: string;
      action: string;
      check: string;
      code: string;
    };
  };
  decentrathon: {
    eyebrow: string;
    title: string;
    period: string;
    teamBadge: string;
    experimentTitle: string;
    experimentBody: string;
    baselineTitle: string;
    baselineNote: string;
    speedValue: string;
    speedLabel: string;
    speedBaseline: string;
    speedAfter: string;
    vramValue: string;
    vramLabel: string;
    vramBaseline: string;
    vramAfter: string;
    allHeadline: string;
    allDetail: string;
    speedHeadline: string;
    speedDetail: string;
    vramHeadline: string;
    vramDetail: string;
    metricTabs: {
      all: string;
      speed: string;
      vram: string;
    };
    myRoleTitle: string;
    myRoleBody: string;
    metricMeaningTitle: string;
    metricMeaningBody: string;
    teamResultShort: string;
    myContributionShort: string;
    stack: string[];
    caseChain: {
      task: string;
      action: string;
      check: string;
      code: string;
    };
  };
  securityAuditor: {
    eyebrow: string;
    title: string;
    summary: string;
    repoLabel: string;
    tabVulnerable: string;
    tabHardened: string;
    scoreVulnerable: string;
    scoreHardened: string;
    vulnerableCaption: string;
    hardenedCaption: string;
    selectRowHint: string;
    evidenceLabel: string;
    remediationLabel: string;
    owaspLabel: string;
    fixHeaderLabel: string;
    vulnerableFindings: SecurityFinding[];
    hardenedChecks: SecurityFinding[];
  };
  timelineSection: {
    eyebrow: string;
    title: string;
    items: TimelineEntry[];
    certsTitle: string;
    verifyLabel: string;
    certs: CertificateItem[];
  };
  goalsAndAbout: {
    goalsTitle: string;
    whyTeamPrefix: string;
    whyTeamMorphList: string[];
    whyTeamSuffix: string;
    goals: string[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
    livingDetailLabel: string;
    livingDetailText: string;
    contactTitle: string;
    contactSub: string;
  };
  brief: {
    statusBadge: string;
    name: string;
    roleTitle: string;
    location: string;
    intro: string;
    downloadCvBtn: string;
    cvLangLabel: string;
    cvPdfNote: string;
    printPdfBtn: string;
    contactBtn: string;
    projectsBtn: string;
    copyLinkBtn: string;
    copiedLink: string;
    copiedEmailBtn: string;
    portfolioSwitchBtn: string;
    qrCaption: string;
    topFacts: ProofFactItem[];
    kpiStrip: string[];
    fitMatrixTitle: string;
    fitMatrixRows: VacancyFitRow[];
    sectionTitles: {
      featuredProject: string;
      moreProjects: string;
      keyProjects: string;
      experience: string;
      skills: string;
      education: string;
      languages: string;
      certificates: string;
      contact: string;
      detailsOpen: string;
      detailsClose: string;
      provenLabel: string;
    };
    keyProjects: BriefProjectItem[];
    experience: BriefExperienceItem[];
    skillGroups: BriefSkillGroup[];
    readiness: {
      title: string;
      rows: { label: string; value: string }[];
      reposTitle: string;
    };
    contactSub: string;
  };
  palette: {
    dialogLabel: string;
    placeholder: string;
    empty: string;
    groups: {
      mode: string;
      projects: string;
      resume: string;
      contacts: string;
      languages: string;
    };
    items: {
      switchPortfolio: string;
      switchBrief: string;
      jumpFunnellens: string;
      jumpActivity: string;
      jumpDomPipeline: string;
      openFullReport: string;
      jumpDecentrathon: string;
      jumpSecurity: string;
      jumpTimeline: string;
      jumpBriefProjects: string;
      jumpBriefExperience: string;
      jumpBriefEducation: string;
      downloadCvRu: string;
      downloadCvEn: string;
      printPdf: string;
      copyBriefLink: string;
      openTelegram: string;
      sendEmail: string;
      copyEmail: string;
      openGithub: string;
    };
    closeHint: string;
  };
  footer: string;
}

const SHARED_CERTS: CertificateItem[] = [
  {
    title: "Building with the Claude API",
    issuer: "Claude Academy",
    date: "Nov 29, 2026",
    url: "https://academy.claude.com/verify/2f8a615116ee39c63bb5ec7b3238f6ad",
  },
  {
    title: "Claude Code: Software Engineering with Generative AI Agents",
    issuer: "Vanderbilt University (Coursera)",
    date: "Nov 29, 2026",
    url: "https://coursera.org/verify/ZF2VOVSV3M1S",
  },
  {
    title: "Network Security",
    issuer: "Cisco Networking Academy",
    date: "Nov 2026",
    url: "https://www.netacad.com/certificates?issuanceId=98ef2678-d88e-4af1-a91f-44708fe039f2",
  },
  {
    title: "Assets, Threats, and Vulnerabilities",
    issuer: "Google (Coursera)",
    date: "Nov 2026",
    url: "https://coursera.org/verify/BAJMOLF8YQX7",
  },
  {
    title: "Ethical Hacking & CompTIA PenTest+ V3 Prep Course",
    issuer: "Packt (Coursera)",
    date: "Oct 2026",
    url: "https://coursera.org/verify/B4UOC0KV9HDH",
  },
  {
    title: "Introduction to Cybersecurity Tools & Cyberattacks",
    issuer: "IBM (Coursera)",
    date: "Oct 2026",
    url: "https://coursera.org/verify/M3GBX7YWQJAW",
  },
];

const VULNERABLE_FINDINGS_EN: SecurityFinding[] = [
  {
    id: "CORS-POLICY",
    severity: "Critical",
    status: "FAIL",
    title: "Cross-Origin Resource Sharing (CORS)",
    owaspRef: "OWASP A01:2021 — Broken Access Control",
    evidence:
      "Arbitrary Origin 'https://auditor-cors-check.example' is reflected in Access-Control-Allow-Origin with Access-Control-Allow-Credentials: true.",
    remediation:
      "Validate Origin against a strict static allowlist and never combine arbitrary Origin reflection with Access-Control-Allow-Credentials: true.",
    fixHeader: "Access-Control-Allow-Origin: https://app.example.com",
  },
  {
    id: "HDR-CSP",
    severity: "High",
    status: "FAIL",
    title: "Content-Security-Policy (CSP)",
    owaspRef: "OWASP A05:2021 — Security Misconfiguration",
    evidence: "Content-Security-Policy header is missing.",
    remediation:
      "Restrict script/object origins and disallow frame embedding so XSS and inline injection cannot execute arbitrary payloads.",
    fixHeader: "Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none'",
  },
  {
    id: "COOKIE-1-HTTPONLY",
    severity: "High",
    status: "FAIL",
    title: "Cookie 'sessionid' HttpOnly Flag",
    owaspRef: "OWASP A07:2021 — Session Hijacking Protection",
    evidence: "Cookie 'sessionid=demo123; Path=/' is missing the HttpOnly attribute.",
    remediation: "Set HttpOnly so document.cookie cannot read the session identifier from client scripts.",
    fixHeader: "Set-Cookie: sessionid=...; Path=/; HttpOnly; Secure; SameSite=Strict",
  },
  {
    id: "HDR-XFO",
    severity: "Medium",
    status: "FAIL",
    title: "Clickjacking Protection (X-Frame-Options)",
    owaspRef: "OWASP A05:2021 — Clickjacking Defense",
    evidence: "Weak or missing clickjacking protection (X-Frame-Options='').",
    remediation: "Disallow framing on third-party sites via X-Frame-Options: DENY and CSP frame-ancestors.",
    fixHeader: "X-Frame-Options: DENY",
  },
  {
    id: "INFO-DISCLOSURE",
    severity: "Low",
    status: "WARN",
    title: "Server & Technology Version Disclosure",
    owaspRef: "OWASP A05:2021 — Fingerprinting Exposure",
    evidence: "Response headers expose Server: Apache/2.4.49 (Demo), X-Powered-By: PHP/7.4.3.",
    remediation: "Strip X-Powered-By headers and suppress granular version banners at the proxy/app edge.",
    fixHeader: "ServerTokens Prod  (strip X-Powered-By)",
  },
];

const HARDENED_CHECKS_EN: SecurityFinding[] = [
  {
    id: "HDR-HSTS",
    severity: "Low",
    status: "PASS",
    title: "Strict-Transport-Security (HSTS)",
    owaspRef: "OWASP A02:2021 — Cryptographic Failures",
    evidence: "max-age=31536000; includeSubDomains active on /hardened target.",
    remediation: "Enforces HTTPS across subdomains for 1 year cleanly.",
    fixHeader: "Strict-Transport-Security: max-age=31536000; includeSubDomains",
  },
  {
    id: "HDR-CSP",
    severity: "High",
    status: "PASS",
    title: "Content-Security-Policy + X-Frame-Options",
    owaspRef: "OWASP A05:2021 — Security Misconfiguration",
    evidence: "default-src 'self', frame-ancestors 'none', X-Frame-Options: DENY verified.",
    remediation: "Blocks inline injection and cross-origin framing.",
    fixHeader: "Content-Security-Policy: default-src 'self'; frame-ancestors 'none'",
  },
  {
    id: "COOKIE-FLAGS",
    severity: "High",
    status: "PASS",
    title: "Session Cookie Attribute Hardening",
    owaspRef: "OWASP A07:2021 — Session Protection",
    evidence: "HttpOnly, Secure & SameSite=Strict present on Set-Cookie.",
    remediation: "Protects session tokens against XSS extraction and CSRF.",
    fixHeader: "Set-Cookie: sessionid=...; HttpOnly; Secure; SameSite=Strict",
  },
];

export const PROFILE_CONTENT: Record<Locale, LocaleContent> = {
  ru: {
    nav: {
      projects: "Проекты",
      experience: "Опыт",
      contacts: "Контакты",
      funnellens: "Разрез FunnelLens",
      activity: "Активность GitHub",
      domPipeline: "Как работает пин",
      decentrathon: "Decentrathon",
      security: "Аудитор HTTP",
      timeline: "Опыт и учёба",
      briefKeyProjects: "Проекты",
      briefExperience: "Опыт",
      briefSkills: "Навыки",
      briefEducation: "Образование",
      cmdHint: "Поиск",
      reduceMotion: "Меньше анимации",
      reduceMotionActive: "Анимация снижена",
      langSwitcherLabel: "Переключение языка",
      manualCopyLabel: "Скопируйте вручную",
      manualCopyCloseLabel: "Закрыть окно копирования",
    },
    modeSwitch: {
      ariaLabel: "Переключить режим просмотра",
      portfolioLabel: "Портфолио",
      portfolioShort: "Портфолио",
      briefLabel: "Для рекрутера",
      briefShort: "HR",
    },
    hero: {
      eyebrow: "AI Product & Security · 3 курс AITU · Астана",
      name: "Темирлан Рахым",
      intro:
        "Веб-сервисы и единый аудитор сайтов перед релизом: Chromium 1280×800, OWASP-оценка и E2E-тест форм.",
      introMobile:
        "Веб-сервисы и аудитор сайтов: Chromium 1280×800, OWASP и E2E-тест форм.",
      ctaPrimary: "Открыть живой аудит 3-в-1",
      ctaTelegram: "Написать в Telegram",
      ctaBrief: "Для рекрутера",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "Email tamerlanrakhim135@gmail.com скопирован",
      copiedTelegram: "Telegram @yobxes скопирован",
      location: "Астана · Удалённо",
      layerScreen: "Слой 01 · Live Chromium 1280×800",
      layerDom: "Слой 02 · OWASP Grade C → A+",
      layerNote: "Слой 03 · UX-пины и E2E 0 → 1",
      pinCtaHint: "Нажмите на пин, чтобы открыть доказательство →",
    },
    activity: {
      eyebrow: "Не симуляция · GitHub REST API (ISR 3600 с)",
      title: "Последняя инженерная активность",
      subtitle:
        "Реальные коммиты и PR из моих четырёх публичных репозиториев вместо выдуманных лент.",
      liveBadge: "GitHub API · live",
      fallbackBadge: "Сохранённый снапшот GitHub",
      clockLabel: "Астана (UTC+5)",
      telegramStatus: "Отвечаю в Telegram @yobxes",
      viewCommit: "Коммит",
    },
    preReleaseDemo: {
      projectName: "Pre-Release Site Auditor · 3-в-1 Студия",
      browserUrl: "pre-release-auditor.vercel.app/?url=https%3A%2F%2Fwww.phishingbox.com",
      layerScreen: "Слой 01 · Chromium 1280×800",
      layerDom: "Слой 02 · OWASP C → A+",
      layerNote: "Слой 03 · 60 → 100",
      pinQuestion: "Grade C (60) → A+ (100)?",
      beforeBadge: "Live Scan · Grade C",
      afterBadge: "Live Scan · Grade A+",
      beforeStateLabel: "До защиты (C · 60)",
      afterStateLabel: "После (A+ · 100)",
      uiShownLabel: "Студия: 1280×800 + OWASP + UX",
      runSourceNote: "Реальный захват студии pre-release-auditor.vercel.app",
      standUiCaption: "",
      headlineBefore: "OWASP 60/100 · UX 92/100",
      headlineAfter: "OWASP 100/100 · UX 100/100",
      subtitleBefore:
        "На phishingbox.com найдены 3 дыры заголовков; сравнение с Grade A+.",
      subtitleAfter:
        "На temirlan-about.vercel.app все заголовки и UX-пины дают 100/100.",
      traceSequence: "URL → Headless Chromium (1280×800) → OWASP + UX + E2E",
      idleHint:
        "Переключите «Grade C / A+» или сдвиньте слайдер по живому снимку 1280×800.",
      toggleToAfterLabel: "Сравнить с Grade A+",
      toggleToBeforeLabel: "Вернуть Grade C",
      compactBeforeLabel: "C · 60",
      compactAfterLabel: "A+ · 100",
      storageCounterLabel: "OWASP Score:",
      openFullReportLabel: "Запустить живой аудит URL",
      tabSecurityLabel: "Отчёт 0 → 1: API и minimist",
      tabParamsLabel: "Отчёт 0 → 1: cookie, CSP, nosniff",
      detailsToggleLabel: "Как работает единый аудитор",
      howItWorksLabel: "Проверить любой URL ниже ↓",
      repoLabel: "Код на GitHub ↗",
      mobileBannerText: "Live Chromium + OWASP",
      mobileFormTitle: "Pre-Release Studio (3-в-1: UX · OWASP · E2E)",
      caseChain: {
        task: "Задача: объединить live Chromium UX-пины, OWASP-анализ заголовков и E2E-тест форм в одном инструменте.",
        action: "Что сделал: поднял SSRF-безопасный прокси + headless Chromium (1280×800), OWASP-грейдинг и встроенную E2E-лабораторию форм (0 → 1).",
        check: "Как проверил: unit-тесты Vitest, живые прогоны Chromium по реальным доменам и 0 → 1 / HTTP 503 сценарии.",
        code: "Репозиторий: Aspart7/pre-release-auditor",
      },
    },
    funnelDemo: {
      eyebrow: "Публичное демо · без входа и вызова Gemini",
      title: "Как пин попадает на нужное место",
      leadSentence:
        "Показывает прямо на скриншоте, что может мешать посетителю оставить заявку.",
      zeroAuthTag: "Публичное демо · 1280×800",
      modeOriginal: "Исходный экран",
      modeFixed: "Вариант исправления",
      pinQuestion: "Зачем здесь телефон?",
      ruleBadge: "friction.fields · -8 баллов",
      explanationTitle: "Почему здесь уходят посетители",
      explanationBody: "Человек ещё не видел продукт, а у него уже просят номер.",
      showFixBtn: "Показать исправление",
      showOriginalBtn: "Вернуть оригинал",
      wipeSliderLabel: "Сдвиг границы сравнения: исходный экран и исправление",
      originalBadge: "Исходный экран",
      fixedBadge: "Исправлено",
      phoneLabel: "Work phone *",
      phoneValue: "+1 (555) 014-2200",
      emailLabel: "Work email",
      emailValue: "finance@company.com",
      emailHelper: "Без обязательного звонка с продажами",
      ctaBefore: "Continue",
      ctaAfter: "Open sample approval flow",
      openFullReport: "Посмотреть пример",
      openLiveApp: "Весь FunnelLens",
      githubRepo: "Код на GitHub",
      howPinLandsLink: "Как устроены координаты пина ↓",
      idleHint: "Нажмите на пин у поля «Work phone *», чтобы сравнить исходный и исправленный экран.",
      technicalDetailsToggle: "Технические детали и метод (Задача → Код)",
      beforeStateLabel: "До (выделено поле телефона)",
      afterStateLabel: "После (доступ без звонка)",
      afterResultSummary: "Вместо телефона — рабочий email без обязательного звонка с продажами; кнопка ведёт сразу к демо.",
      pinStepsHeading: "Как пин попадает на нужное место",
      pinStepsSubheading:
        "Интерактивная проверка «Попробуй сломать пин» + пайплайн capture.ts → rubric.ts → PinCanvas.tsx",
      breakPinTitle: "Попробуй сломать пин: ширина фрейма",
      breakPinHint:
        "Тяните ширину с 1280 до 390 px — пин держится на поле Work phone * благодаря процентным координатам.",
      widthSliderLabel: "Ширина макета LedgerLane",
      pinLockedBadge: "Пин приклеен к #ll-phone-field",
      pinSteps: [
        {
          id: "element",
          stepNumber: "01",
          label: "Элемент",
          title: "1. Элемент — захват реального DOM-узла",
          description:
            "Headless Chromium (capture.ts) обходит видимые поля страницы и читает getBoundingClientRect() для ll-phone-field. AI выбирает конкретный elementId, а не координаты на глаз.",
          codeRef: "capture.ts · el.getBoundingClientRect()",
          calloutTitle: "Найденный узел в capture.ts",
          calloutValue: "ll-phone-field (input) · 358×48 px на 1280×800",
        },
        {
          id: "coords",
          stepNumber: "02",
          label: "Координаты",
          title: "2. Координаты — нормировка к кадру 1280×800",
          description:
            "Прямоугольник переводится в проценты xPct, yPct, wPct, hPct. Сервер rubric.ts в normalizeAndScoreAudit() проверяет, что elementId существует, и иначе переводит пин на viewport.",
          codeRef: "rubric.ts · normalizeAndScoreAudit()",
          calloutTitle: "Процентная рамка",
          calloutValue: "xPct: 6.25% · yPct: 45.5% · wPct: 28% · hPct: 6%",
        },
        {
          id: "pin",
          stepNumber: "03",
          label: "Пин",
          title: "3. Пин — отрисовка поверх aspect-[16/10]",
          description:
            "PinCanvas.tsx рендерит кадр внутри контейнера 16:10 и вычисляет pinX = xPct + min(wPct*0.25, 6), pinY = yPct. На 390px и 1440px пин держится ровно на том же поле.",
          codeRef: "PinCanvas.tsx · pinX = xPct + min(wPct*0.25, 6)",
          calloutTitle: "Точка активного маркера",
          calloutValue: "left: 12.25% · top: 45.5%",
        },
      ],
      caseChain: {
        task: "Задача: привязывать замечания по UX не к абстрактным пикселям, а к конкретному элементу формы.",
        action: "Что сделал: нормализация getBoundingClientRect() к кадру 1280×800 и серверная валидация elementId.",
        check: "Как проверил: слайдер ширины 1280→390 px держит смещение пина в пределах 2 px.",
        code: "Публичное демо + Aspart7/funnellens",
      },
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel Challenge · Astana Hub · Окт 2026",
      title: "Ускорение и память при дообучении Qwen2 QLoRA",
      period: "Окт 2026",
      teamBadge: "Результат команды Toak (точность модели сохранена)",
      experimentTitle: "Эксперимент команды",
      experimentBody:
        "Оптимизировали пайплайн QLoRA-дообучения модели Qwen2 на одной GPU Kaggle T4 и сравнивали итерации с исходным базовым запуском (100%).",
      baselineTitle: "Время прогона и пиковый VRAM против исходной базы",
      baselineNote: "База сравнения (100%): исходный прогон QLoRA Qwen2 на Kaggle T4 до оптимизаций",
      speedValue: "1,72×",
      speedLabel: "ускорение прогона",
      speedBaseline: "База (100% времени)",
      speedAfter: "58% времени (1/1.72) · 1,72× быстрее",
      vramValue: "13,7×",
      vramLabel: "снижение пикового VRAM",
      vramBaseline: "База (100% памяти GPU)",
      vramAfter: "7,3% памяти (1/13.7) · ~1 ГБ",
      allHeadline: "1,72× быстрее · 13,7× меньше VRAM",
      allDetail: "Сократили длительность обучения и снизили пик видеопамяти до ~1 ГБ без потери качества.",
      speedHeadline: "1,72× быстрее",
      speedDetail: "Время прогона снизилось до 58,1% (1/1,72) от исходного запуска Qwen2 на одной GPU Kaggle T4.",
      vramHeadline: "13,7× меньше VRAM",
      vramDetail: "Пиковое потребление видеопамяти сокращено до ~1 ГБ — 7,3% (1/13,7) от базового прогона.",
      metricTabs: {
        all: "Обе метрики",
        speed: "Время прогона",
        vram: "Видеопамять (VRAM)",
      },
      myRoleTitle: "Мой личный вклад в команде Toak",
      myRoleBody:
        "Писал GPU Triton-кернелы (@triton.jit: RMSNorm, RoPE, LoRA dropout, gated activation, NF4 dequant и chunked head loss) и профилировал время шага с пиковым VRAM на Kaggle T4 (90.6с → 52.8с, 14 345 → 1 045 MiB, 10/10 проверок).",
      metricMeaningTitle: "Что это даёт на практике",
      metricMeaningBody:
        "Укладывает обучение Qwen2 в ~1 ГБ вместо переполнения 16 ГБ Tesla T4 (eval loss 2.04966 → 2.04963) и ускоряет цикл экспериментов в 1,72 раза.",
      teamResultShort: "Команда Toak: 90.6с → 52.8с (1,72×) · 14 345 → 1 045 MiB (13,7×)",
      myContributionShort: "Мой вклад: Triton GPU-кернелы (@triton.jit) и профилирование T4",
      stack: ["Python", "Triton", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
      caseChain: {
        task: "Задача: сократить время прогона и уложить дообучение Qwen2 QLoRA в память одной Kaggle T4 GPU без потери качества.",
        action: "Что сделал: в команде Toak настроил воспроизводимые прогоны QLoRA и профилировал время шага и пиковый VRAM на каждой итерации.",
        check: "Как проверил: зафиксированы базовый и оптимизированный прогоны (1,72× быстрее, 13,7× меньше VRAM, пик ~1 ГБ).",
        code: "График ниже и репозиторий Aspart7/temirlan-about (DecentrathonChart.tsx)",
      },
    },
    securityAuditor: {
      eyebrow: "Рабочий отчёт · Python CLI без внешних зависимостей",
      title: "Web Security Headers Auditor",
      summary:
        "Нажмите на любую строку реального JSON-отчёта со стенда /vulnerable или переключитесь на /hardened, чтобы зачеркнуть уязвимые пункты и поднять итоговый гейдж до 100/100 (4/4 unittest).",
      repoLabel: "Код и отчёты на GitHub",
      tabVulnerable: "/vulnerable",
      tabHardened: "/hardened",
      scoreVulnerable: "Score: 0 / 100 · Grade F · Apache/2.4.49",
      scoreHardened: "Score: 100 / 100 · Grade A+ · Заголовки настроены",
      vulnerableCaption: "Выбранный стенд: /vulnerable (vulnerable_report.json)",
      hardenedCaption: "Выбранный стенд: /hardened (hardened_report.html)",
      selectRowHint: "Выберите строку — справа раскроется правило OWASP и фикс",
      evidenceLabel: "Факт из ответа сервера",
      remediationLabel: "Рекомендация к исправлению",
      owaspLabel: "Классификация",
      fixHeaderLabel: "Что добавить в конфиг",
      vulnerableFindings: [
        {
          id: "CORS-POLICY",
          severity: "Critical",
          status: "FAIL",
          title: "Отражение произвольного Origin с Credentials",
          owaspRef: "OWASP A01:2021 — Broken Access Control",
          evidence:
            "Arbitrary Origin 'https://auditor-cors-check.example' reflected in Access-Control-Allow-Origin with Access-Control-Allow-Credentials: true.",
          remediation:
            "Проверяйте Origin по строгому статическому белому списку и никогда не возвращайте произвольный Origin вместе с Credentials: true.",
          fixHeader: "Access-Control-Allow-Origin: https://app.example.com",
        },
        {
          id: "HDR-CSP",
          severity: "High",
          status: "FAIL",
          title: "Отсутствует Content-Security-Policy (CSP)",
          owaspRef: "OWASP A05:2021 — Security Misconfiguration",
          evidence: "Content-Security-Policy header is missing.",
          remediation:
            "Ограничьте источники скриптов и объектов (default-src 'self', object-src 'none') и запретите встраивание во фреймы.",
          fixHeader: "Content-Security-Policy: default-src 'self'; object-src 'none'; frame-ancestors 'none'",
        },
        {
          id: "COOKIE-1-HTTPONLY",
          severity: "High",
          status: "FAIL",
          title: "У cookie 'sessionid' нет флага HttpOnly",
          owaspRef: "OWASP A07:2021 — Session Hijacking Protection",
          evidence: "Cookie 'sessionid=demo123; Path=/' is missing the HttpOnly attribute.",
          remediation:
            "Добавьте HttpOnly в Set-Cookie для sessionid, чтобы JS (document.cookie) не мог прочитать токен при XSS.",
          fixHeader: "Set-Cookie: sessionid=...; Path=/; HttpOnly; Secure; SameSite=Strict",
        },
        {
          id: "HDR-XFO",
          severity: "Medium",
          status: "FAIL",
          title: "Нет защиты от Clickjacking (X-Frame-Options)",
          owaspRef: "OWASP A05:2021 — Clickjacking Defense",
          evidence: "Weak or missing clickjacking protection (X-Frame-Options='').",
          remediation: "Добавьте X-Frame-Options: DENY и CSP frame-ancestors 'none'.",
          fixHeader: "X-Frame-Options: DENY",
        },
        {
          id: "INFO-DISCLOSURE",
          severity: "Low",
          status: "WARN",
          title: "Утечка версий Server и PHP в заголовках",
          owaspRef: "OWASP A05:2021 — Fingerprinting Exposure",
          evidence: "Server: Apache/2.4.49 (Demo), X-Powered-By: PHP/7.4.3",
          remediation: "Уберите заголовок X-Powered-By и сократите баннер Server до минимального.",
          fixHeader: "ServerTokens Prod  (удалить X-Powered-By)",
        },
      ],
      hardenedChecks: [
        {
          id: "HDR-HSTS",
          severity: "Low",
          status: "PASS",
          title: "Strict-Transport-Security (HSTS) активен",
          owaspRef: "OWASP A02:2021 — Cryptographic Failures",
          evidence: "Strict-Transport-Security: max-age=31536000; includeSubDomains",
          remediation: "Браузер принудительно использует HTTPS для всех поддоменов 1 год.",
          fixHeader: "Strict-Transport-Security: max-age=31536000; includeSubDomains",
        },
        {
          id: "HDR-CSP",
          severity: "High",
          status: "PASS",
          title: "CSP и X-Frame-Options защищают страницу",
          owaspRef: "OWASP A05:2021 — Security Misconfiguration",
          evidence: "default-src 'self', frame-ancestors 'none', X-Frame-Options: DENY",
          remediation: "Блокирует сторонние скрипты и встраивание в iframe.",
          fixHeader: "Content-Security-Policy: default-src 'self'; frame-ancestors 'none'",
        },
        {
          id: "COOKIE-FLAGS",
          severity: "High",
          status: "PASS",
          title: "Флаги HttpOnly, Secure и SameSite=Strict выставлены",
          owaspRef: "OWASP A07:2021 — Session Protection",
          evidence: "Set-Cookie включает HttpOnly; Secure; SameSite=Strict",
          remediation: "Защищает сессию от чтения из JS и CSRF-атак.",
          fixHeader: "Set-Cookie: sessionid=...; HttpOnly; Secure; SameSite=Strict",
        },
      ],
    },
    timelineSection: {
      eyebrow: "Спокойная хронология · 2023 — 2027",
      title: "Опыт и образование",
      items: [
        {
          period: "Лето 2026",
          kind: "experience",
          kindLabel: "Стажировка",
          title: "Стажёр IT-поддержки и AI-проектов",
          org: "ТОО «Колледж управления», Астана",
          summary:
            "Настраивал и обслуживал 10+ рабочих станций Windows и корпоративные аккаунты LLM в AI-лаборатории; систематизировал таблицы успеваемости и помогал с силлабусами.",
        },
        {
          period: "2026",
          kind: "project",
          kindLabel: "Пет-проект",
          title: "Telegram Audit Archiver",
          org: "Docker · Python · Telethon · SQLite",
          summary:
            "Контейнеризованный сервис аудита чатов: потокобезопасный SQLite, автоочистка по TTL, экранирование HTML, секреты через env и non-root Dockerfile (4 unittest).",
          repoUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          repoLabel: "Репозиторий",
        },
        {
          period: "2024 — Июнь 2027",
          kind: "education",
          kindLabel: "Университет",
          title: "Astana IT University (AITU)",
          org: "Бакалавриат: Кибербезопасность (на английском), 3 курс",
          summary:
            "Сетевая и веб-безопасность, системный анализ и прикладные AI-инструменты.",
        },
        {
          period: "2023 — 2024",
          kind: "education",
          kindLabel: "Перевод в IT",
          title: "Astana International University (AIU) × UIBE (Пекин)",
          org: "Международная торговля (Double-Degree, 1 курс)",
          summary: "Интенсивный английский и начальный китайский до перевода в AITU.",
        },
        {
          period: "Выпуск 2023",
          kind: "education",
          kindLabel: "Лицей",
          title: "Астана БІЛІМ-ИННОВАЦИЯ лицейі (БИЛ)",
          org: "Среднее образование (STEM)",
          summary: "Профильная математика, физика и обучение на английском.",
        },
      ],
      certsTitle: "Подтверждённые сертификаты",
      verifyLabel: "Проверить",
      certs: SHARED_CERTS,
    },
    goalsAndAbout: {
      goalsTitle: "Инженерный фокус и развитие",
      whyTeamPrefix: "Реализовал в интерфейсах",
      whyTeamMorphList: ["4 полные локали (RU / EN / KK / ZH)"],
      whyTeamSuffix:
        "с учётом Intl.Segmenter и мобильной вёрстки без хардкода. Хочу расти в AI Product Engineer, выпускать фичи end-to-end и проходить код-ревью.",
      goals: [
        "Выпускать фичи end-to-end на Next.js, TypeScript и Playwright; есть локальные модули Firebase и Stripe",
        "Держать локализацию и вёрстку аккуратными на десктопе и телефоне",
        "Работать короткими проверяемыми PR с реальным деплоем",
      ],
      languagesTitle: "Языки",
      languages: [
        { name: "Русский", level: "Родной (C2)" },
        { name: "Казахский", level: "Продвинутый (C1)" },
        { name: "Английский", level: "Upper-Intermediate (B2)" },
        { name: "Китайский", level: "Базовый (AIU / UIBE)" },
      ],
      livingDetailLabel: "Вне кода",
      livingDetailText:
        "Играю за сборные AITU по баскетболу и армрестлингу — привык к системной практике и работе на общий результат.",
      contactTitle: "Связаться со мной",
      contactSub: "Быстрее всего отвечаю в Telegram @yobxes или по почте.",
    },
    brief: {
      statusBadge: "Открыт к стажировке и Junior (AI / Frontend / AppSec)",
      name: "Темирлан Рахым",
      roleTitle: "Студент 3 курса AITU (Кибербезопасность, на англ.) · AI Product & Web",
      location: "Астана · Удалённо / гибко 20–30 ч/нед",
      intro:
        "Собираю рабочие веб-сервисы и AI-инструменты, которые помогают командам запускать сайты без багов и проблем с безопасностью. Удобно совмещаю с учёбой в удалённом или гибком формате и быстро вникаю в код через короткие PR.",
      downloadCvBtn: "Скачать резюме",
      cvLangLabel: "PDF:",
      cvPdfNote: "Резюме в PDF (RU и EN); кнопка печати собирает 1 страницу A4 с QR-кодом.",
      printPdfBtn: "Печать / 1 стр. A4 PDF",
      contactBtn: "Написать",
      projectsBtn: "Режим «Портфолио»",
      copyLinkBtn: "Поделиться ссылкой",
      copiedLink: "Скопирована ссылка ?view=brief&lang=ru",
      copiedEmailBtn: "Скопировать Email",
      portfolioSwitchBtn: "Открыть режим «Портфолио»",
      qrCaption: "QR на портфолио",
      topFacts: [
        {
          label: "Живой сервис 3-в-1",
          value: "Проверяет любой сайт за 5 сек: скриншот 1280×800, защита A+ и формы",
          href: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=ru`,
        },
        {
          label: "Хакатон Decentrathon 6.0",
          value: "Ускорили обучение AI-модели в 1,72× и сократили память в 13,7×",
          href: "#decentrathon",
        },
        {
          label: "4 языка, тесты и Git PR",
          value: "Портфолио на RU/EN/KK/ZH, автотесты Playwright и чистая история PR",
          href: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr",
        },
      ],
      kpiStrip: [
        "Pre-Release Auditor 3-в-1: 26 тестов · OWASP Grade A+",
        "Decentrathon 6.0 (Team Toak): 1,72× быстрее · 13,7× меньше VRAM",
        "4 реализованные локали (RU/EN/KK/ZH)",
        "6 проверяемых сертификатов",
      ],
      fitMatrixTitle: "Соответствие требованиям (факт → доказательство)",
      fitMatrixRows: [
        {
          requirement: "Продакшен-фичи на Next.js и Vercel",
          proofLabel: "Pre-Release Site Auditor (3-в-1)",
          proofHref: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=ru`,
          note: "Единый живой сервис без логина; 26 автотестов; локально тестировал Firebase Auth и Stripe",
        },
        {
          requirement: "Локализация UI (4 локали: RU/EN/KK/ZH)",
          proofLabel: "RU / EN / KK / ZH + Intl.Segmenter",
          proofHref: "/?lang=kk",
          note: "4 полных языка в портфолио с проверкой на 360–430px без поломки вёрстки",
        },
        {
          requirement: "Git-культура: ветки, PR и ревью",
          proofLabel: "GitHub PR #1–#7 и ветки",
          proofHref: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr",
          note: "Короткие ветки, раздельные коммиты и preview-сборки на Vercel",
        },
        {
          requirement: "Работа с AI-воркфлоу (Claude Code / Gemini)",
          proofLabel: "Сертификаты Claude API + Claude Code",
          proofHref: "https://academy.claude.com/verify/2f8a615116ee39c63bb5ec7b3238f6ad",
          note: "Привязка AI-замечаний к DOM-координатам и строгие проверки схем",
        },
        {
          requirement: "Внимательность к деталям и тестирование",
          proofLabel: "Playwright E2E + OWASP Grade A+",
          proofHref: PRE_RELEASE_REPO_URL,
          note: "Автоматическая проверка вёрстки, A4-печати, Lighthouse и HTTP-безопасности",
        },
      ],
      sectionTitles: {
        featuredProject: "Главный проект (3-в-1)",
        moreProjects: "Другие проекты",
        keyProjects: "Ключевые проекты",
        experience: "Опыт и практика",
        skills: "Навыки на практике",
        education: "Образование",
        languages: "Языки",
        certificates: "Сертификаты (проверка)",
        contact: "Контакты",
        detailsOpen: "Техдетали",
        detailsClose: "Скрыть",
        provenLabel: "Применено в:",
      },
      keyProjects: [
        {
          id: "pre-release-auditor",
          title: "Pre-Release Site Auditor — единый 3-в-1 веб-аудитор",
          period: "2026 · Next.js 15 / TypeScript / Playwright / OWASP",
          badge: "3-в-1 · Live (OWASP A+)",
          modules: [
            "01 · Экран 1280×800 и UX-пины",
            "02 · Безопасность OWASP (A+..F)",
            "03 · E2E-тест форм и API",
          ],
          oneLineContribution:
            "Объединил три своих инструмента (UX-анализ FunnelLens, сканер заголовков безопасности и E2E-проверку форм) в один живой сервис. Вставляете любую ссылку — через 5 секунд получаете реальный скриншот первого экрана с подсказками, оценку защиты с готовым фиксом и проверку работы сайта.",
          proofLabel: "Открыть живой аудитор ↗",
          proofUrl: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=ru`,
          secondaryProofLabel: "Код на GitHub ↗",
          secondaryProofUrl: PRE_RELEASE_REPO_URL,
          details: [
            "Стек и архитектура: headless Chromium 1280×800 с нормализацией координат getBoundingClientRect() (модуль ex-FunnelLens), SSRF-защита и OWASP-оценка заголовков (Set-Cookie, CSP, HSTS, COOP) со сниппетами Next.js/Nginx, Playwright E2E-стенд 0 → 1 + проверка контракта API и lockfile (minimist@1.2.5). Покрыто 26 тестами Vitest; открытый код влитых модулей: github.com/Aspart7/funnellens и web-security-auditor.",
          ],
        },
        {
          id: "decentrathon",
          title: "Decentrathon 6.0 — AI Engineering (Team Toak)",
          period: "Окт 2026 · Astana Hub",
          badge: "1,72× / 13,7× · Сертификат",
          oneLineContribution:
            "Крупнейший хакатон Казахстана (30–31 окт 2026). Ускорили обучение модели Qwen2 в 1,72 раза и снизили расход видеопамяти в 13,7 раза (~1 ГБ вместо 14,3 ГБ) без потери точности — чтобы тяжёлую модель можно было учить даже на обычной GPU.",
          proofLabel: "График в портфолио",
          proofUrl: "#decentrathon",
          secondaryProofLabel: "Kaggle Notebook ↗",
          secondaryProofUrl: DECENTRATHON_KAGGLE_URL,
          details: [
            "Сертификат участника HCK-2026-Z63MNW94 · Личный вклад: писал 6 @triton.jit GPU-кернелов (RMSNorm, RoPE, MLP, NF4, LoRA dropout, head CE) и профилировал Kaggle T4 (90.6с → 52.8с, 14 345 → 1 045 MiB, eval loss 2.04963, 10/10 проверок).",
          ],
        },
        {
          id: "telegram-archiver",
          title: "Telegram Audit Archiver",
          period: "2026 · Python / Docker / SQLite",
          badge: "Backend · 4 теста",
          oneLineContribution:
            "Серверный бот для рабочих чатов: сохраняет историю правок и удалений сообщений, автоматически чистит устаревшие записи по расписанию (TTL) и запускается в изолированном Docker-контейнере.",
          proofLabel: "GitHub ↗",
          proofUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          details: [
            "Потокобезопасный SQLite, секреты только через env, HTML-экранирование, non-root Dockerfile, healthcheck и 4 unittest.",
          ],
        },
      ],
      experience: [
        {
          id: "college-intern",
          title: "Стажёр IT-поддержки и AI-проектов",
          org: "ТОО «Колледж управления», Астана",
          period: "Лето 2026",
          summary:
            "Настраивал и поддерживал 10+ рабочих ПК и корпоративные AI-аккаунты в учебной ИИ-лаборатории, систематизировал таблицы успеваемости и помогал автоматизировать работу с силлабусами.",
          details: ["Windows, PowerShell и практическое внедрение LLM в учебный процесс."],
        },
        {
          id: "open-source-practice",
          title: "Инженерная и open-source практика",
          org: "GitHub @Aspart7 · Астана",
          period: "2025 — 2026",
          summary:
            "Прохожу полный цикл от идеи до деплоя на Vercel: интерфейс на 4 языках, API, автотесты Playwright/Vitest, проверка безопасности (OWASP A+) и работа через ветки и Pull Request'ы.",
          details: ["Также локально тестировал модули Firebase Auth и Stripe webhook."],
        },
      ],
      skillGroups: [
        {
          title: "Веб и интерфейс",
          items: "Next.js 15, React, TypeScript, Tailwind CSS, HTML/CSS, мультиязычность (RU/EN/KK/ZH)",
          provenIn: "Pre-Release Site Auditor (3-в-1), temirlan-about",
        },
        {
          title: "AI, автотесты и безопасность",
          items: "Claude Code, Claude API, MCP, Gemini API, Playwright E2E, Vitest, OWASP (CSP/HSTS/Cookie), Python, Docker, SQLite",
          provenIn: "Pre-Release Site Auditor, Telegram Archiver, сертификаты",
        },
        {
          title: "Командный процесс и ML",
          items: "Git, GitHub PR / Code Review, Vercel, PyTorch, QLoRA (замеры на Kaggle T4)",
          provenIn: "Decentrathon 6.0 (Team Toak), открытые репозитории",
        },
      ],
      readiness: {
        title: "О себе, формат работы и код",
        rows: [
          {
            label: "Формат и график",
            value: "Астана (UTC+5) · Удалённо или гибкий гибрид · 20–30 ч/нед (удобно совмещаю с 3 курсом AITU) · старт сразу.",
          },
          {
            label: "Подход к работе",
            value: "Люблю превращать идеи в понятный продукт в браузере, а не ограничиваться теорией. Короткие PR, тесты и готовность к тестовому.",
          },
          {
            label: "Команда и вне кода",
            value: "Интервью на RU / EN / KK · играю за сборные AITU по баскетболу и армрестлингу — привык к системной дисциплине.",
          },
          {
            label: "Телефон и мессенджер",
            value: "+7 707 733 77 38 · Telegram @yobxes · tamerlanrakhim135@gmail.com",
          },
        ],
        reposTitle: "Открытый код:",
      },
      contactSub: "Telegram @yobxes, +7 707 733 77 38, почта и GitHub.",
    },
    palette: {
      dialogLabel: "Быстрый поиск по проектам, резюме и языкам",
      placeholder: "Поиск по проектам, резюме, контактам или языкам...",
      empty: "Ничего не найдено",
      groups: {
        mode: "Режим",
        projects: "Проекты",
        resume: "Резюме и CV",
        contacts: "Контакты",
        languages: "Язык",
      },
      items: {
        switchPortfolio: "Переключить в режим «Портфолио»",
        switchBrief: "Переключить в режим «Для рекрутера» (HR)",
        jumpFunnellens: "Hero — Проверка сайта перед релизом (0 → 1 заявка)",
        jumpActivity: "Последняя инженерная активность (GitHub + Астана)",
        jumpDomPipeline: "Попробуй сломать пин (1280 → 390) и пайплайн",
        openFullReport: "Открыть отчёт friction.fields в FunnelLens",
        jumpDecentrathon: "Decentrathon 6.0 — сравнение runtime и VRAM",
        jumpSecurity: "Web Security Headers Auditor — отчёт 0→100",
        jumpTimeline: "Хронология: опыт, проекты и образование",
        jumpBriefProjects: "Матрица соответствия и проекты (режим HR)",
        jumpBriefExperience: "Опыт и стек (режим HR)",
        jumpBriefEducation: "Образование и сертификаты (режим HR)",
        downloadCvRu: "Скачать резюме PDF (Русский, A4)",
        downloadCvEn: "Скачать резюме PDF (English, A4)",
        printPdf: "Печать / 1 стр. A4 PDF с QR-кодом",
        copyBriefLink: "Поделиться прямой ссылкой на режим HR",
        openTelegram: "Открыть Telegram (@yobxes)",
        sendEmail: "Написать на почту (tamerlanrakhim135@gmail.com)",
        copyEmail: "Скопировать Email",
        openGithub: "Открыть GitHub (github.com/Aspart7)",
      },
      closeHint: "ESC",
    },
    footer: "Темирлан Рахым · Next.js 15, TypeScript, Tailwind CSS · 2026",
  },

  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      contacts: "Contacts",
      funnellens: "Self-Audit Hero",
      activity: "GitHub Feed",
      domPipeline: "Pin Pipeline",
      decentrathon: "Decentrathon",
      security: "Security 0→100",
      timeline: "Timeline",
      briefKeyProjects: "Projects",
      briefExperience: "Experience",
      briefSkills: "Skills",
      briefEducation: "Education",
      cmdHint: "Search",
      reduceMotion: "Reduce motion",
      reduceMotionActive: "Motion reduced",
      langSwitcherLabel: "Select site language",
      manualCopyLabel: "Copy manually",
      manualCopyCloseLabel: "Close copy dialog",
    },
    modeSwitch: {
      ariaLabel: "Switch site view mode",
      portfolioLabel: "Portfolio",
      portfolioShort: "Portfolio",
      briefLabel: "For Recruiter",
      briefShort: "HR",
    },
    hero: {
      eyebrow: "AI Product & Security · 3rd-Year AITU · Astana",
      name: "Temirlan Rakhym",
      intro:
        "I build web products and a unified pre-release site auditor: live Chromium 1280×800 UX pins, OWASP Grade A+ headers, and E2E form tests.",
      introMobile:
        "I build web tools and a unified pre-release auditor: Chromium 1280×800, OWASP Grade A+, and E2E form checks.",
      ctaPrimary: "Open live 3-in-1 auditor",
      ctaTelegram: "Message on Telegram",
      ctaBrief: "For Recruiter",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "Copied tamerlanrakhim135@gmail.com",
      copiedTelegram: "Copied Telegram @yobxes",
      location: "Astana · Remote",
      layerScreen: "Layer 01 · Live Chromium 1280×800",
      layerDom: "Layer 02 · OWASP Grade C → A+",
      layerNote: "Layer 03 · UX Pins & E2E 0 → 1",
      pinCtaHint: "Click the pin to inspect proof →",
    },
    activity: {
      eyebrow: "Real telemetry · GitHub REST API (ISR 3600s)",
      title: "Recent Engineering Activity",
      subtitle: "Live commits and PRs fetched across four public repositories instead of simulated feeds.",
      liveBadge: "GitHub API · live",
      fallbackBadge: "Verified GitHub snapshot",
      clockLabel: "Astana (UTC+5)",
      telegramStatus: "Replying on Telegram @yobxes",
      viewCommit: "Commit",
    },
    preReleaseDemo: {
      projectName: "Pre-Release Site Auditor · 3-in-1 Studio",
      browserUrl: "pre-release-auditor.vercel.app/?url=https%3A%2F%2Fwww.phishingbox.com&lang=en",
      layerScreen: "Layer 01 · Chromium 1280×800",
      layerDom: "Layer 02 · OWASP C → A+",
      layerNote: "Layer 03 · 60 → 100",
      pinQuestion: "Grade C (60) → A+ (100)?",
      beforeBadge: "Live Scan · Grade C",
      afterBadge: "Live Scan · Grade A+",
      beforeStateLabel: "Before (C · 60)",
      afterStateLabel: "Hardened (A+ · 100)",
      uiShownLabel: "Studio: 1280×800 + OWASP + UX",
      runSourceNote: "Live capture from pre-release-auditor.vercel.app",
      standUiCaption: "Live Chromium 1280×800 production capture comparing Grade C vs Grade A+.",
      headlineBefore: "OWASP 60/100 · UX 92/100",
      headlineAfter: "OWASP 100/100 · UX 100/100",
      subtitleBefore:
        "phishingbox.com misses 3 headers (60/100); drag to compare Grade A+.",
      subtitleAfter:
        "temirlan-about.vercel.app hits 100/100 OWASP Grade A+ & 100/100 UX.",
      traceSequence: "URL → Headless Chromium (1280×800) → OWASP + UX + E2E",
      idleHint:
        "Switch Grade C / A+ or drag the wipe handle across the live 1280×800 capture.",
      toggleToAfterLabel: "Compare Grade A+",
      toggleToBeforeLabel: "Return to Grade C",
      compactBeforeLabel: "C · 60",
      compactAfterLabel: "A+ · 100",
      storageCounterLabel: "OWASP Score:",
      openFullReportLabel: "Launch live URL audit",
      tabSecurityLabel: "E2E lab 0 → 1: API & minimist",
      tabParamsLabel: "E2E lab 0 → 1: cookie, CSP, nosniff",
      detailsToggleLabel: "How the unified auditor works",
      howItWorksLabel: "Test any URL below ↓",
      repoLabel: "Auditor GitHub ↗",
      mobileBannerText: "Live Chromium + OWASP",
      mobileFormTitle: "Pre-Release Studio (3-in-1: UX · OWASP · E2E)",
      caseChain: {
        task: "Goal: combine live Chromium 1280×800 UX pins, OWASP header grading, and E2E form verification in one auditor.",
        action: "Built: SSRF-safe Chromium proxy, OWASP raw-header inspector, and the interactive 0 → 1 E2E form-loss module.",
        check: "Verified: Vitest suite, live production Chromium scans across public domains, and 0 → 1 / HTTP 503 persistence specs.",
        code: "Repository: Aspart7/pre-release-auditor",
      },
    },
    funnelDemo: {
      eyebrow: "Public Demo · no login or Gemini call required",
      title: "How a pin lands on the exact element",
      leadSentence:
        "Shows directly on the screenshot what stops a visitor from completing a lead form.",
      zeroAuthTag: "Public Demo · 1280×800",
      modeOriginal: "Original screen",
      modeFixed: "Suggested fix",
      pinQuestion: "Why ask for phone here?",
      ruleBadge: "friction.fields · -8 pts",
      explanationTitle: "Why visitors hesitate here",
      explanationBody: "Visitors have not even seen the product yet, and the form already demands a phone number.",
      showFixBtn: "Show fix",
      showOriginalBtn: "Back to original",
      wipeSliderLabel: "Before and after comparison wipe position",
      originalBadge: "Original",
      fixedBadge: "Fixed",
      phoneLabel: "Work phone *",
      phoneValue: "+1 (555) 014-2200",
      emailLabel: "Work email",
      emailValue: "finance@company.com",
      emailHelper: "No sales call required",
      ctaBefore: "Continue",
      ctaAfter: "Open sample approval flow",
      openFullReport: "Full report",
      openLiveApp: "Open FunnelLens",
      githubRepo: "GitHub",
      howPinLandsLink: "Break-the-pin test ↓",
      idleHint: "Click the amber pin on “Work phone *” to inspect the finding and compare before / after.",
      technicalDetailsToggle: "Technical details",
      beforeStateLabel: "Before (phone field highlighted)",
      afterStateLabel: "After (no sales call required)",
      afterResultSummary: "Replaces the phone barrier with work email and moves visitors straight to the sample flow.",
      pinStepsHeading: "How a pin lands on the exact element",
      pinStepsSubheading:
        "Try breaking the pin: drag frame width 1280 → 390 px while capture.ts → rubric.ts → PinCanvas.tsx packets sync",
      breakPinTitle: "Try to break the pin: container width",
      breakPinHint: "Drag 1280px down to 390px — normalized percentage coords keep pin #2 locked onto Work phone *.",
      widthSliderLabel: "LedgerLane capture container width",
      pinLockedBadge: "Pin locked to #ll-phone-field",
      pinSteps: [
        {
          id: "element",
          stepNumber: "01",
          label: "Element",
          title: "1. Element — capture real DOM bounds",
          description:
            "Headless Chromium (capture.ts) measures getBoundingClientRect() on visible nodes like ll-phone-field. AI picks an elementId instead of guessing pixels.",
          codeRef: "capture.ts · el.getBoundingClientRect()",
          calloutTitle: "Captured DOM node",
          calloutValue: "ll-phone-field (input) · 358×48 px at 1280×800",
        },
        {
          id: "coords",
          stepNumber: "02",
          label: "Coordinates",
          title: "2. Coordinates — normalize to frame percentage",
          description:
            "Bounds normalize against 1280×800 into xPct / yPct / wPct / hPct. Server-side normalizeAndScoreAudit (rubric.ts) verifies elementId and falls back cleanly on mismatch.",
          codeRef: "rubric.ts · normalizeAndScoreAudit()",
          calloutTitle: "Normalized box",
          calloutValue: "xPct: 6.25% · yPct: 45.5% · wPct: 28% · hPct: 6%",
        },
        {
          id: "pin",
          stepNumber: "03",
          label: "Pin",
          title: "3. Pin — render inside aspect-[16/10]",
          description:
            "PinCanvas.tsx renders inside a 16:10 frame with pinX = xPct + min(wPct*0.25, 6), pinY = yPct so the pin stays locked across 390px and 1440px viewports.",
          codeRef: "PinCanvas.tsx · pinX = xPct + min(wPct*0.25, 6)",
          calloutTitle: "Pin position",
          calloutValue: "left: 12.25% · top: 45.5%",
        },
      ],
      caseChain: {
        task: "Goal: anchor UX review notes onto real UI elements so pins do not drift when layout width changes.",
        action: "Built: Playwright DOM measurement (capture.ts), percentage normalization (rubric.ts), and PinCanvas overlay.",
        check: "Verified: tested container resize from 1280px down to 390px on the LedgerLane public demo.",
        code: "Repository: Aspart7/funnellens & DomPipelineWorkbench.tsx",
      },
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel Challenge · Astana Hub · Oct 2026",
      title: "Qwen2 QLoRA Runtime & Memory Optimization",
      period: "Oct 2026",
      teamBadge: "Team Toak result (accuracy preserved)",
      experimentTitle: "Team benchmark",
      experimentBody:
        "Benchmarked and tuned a Qwen2 QLoRA fine-tuning pipeline on a single Kaggle T4 GPU against the baseline run (100%).",
      baselineTitle: "Runtime and peak VRAM vs baseline",
      baselineNote: "Baseline (100%): unoptimized Qwen2 QLoRA run on Kaggle T4 GPU",
      speedValue: "1.72×",
      speedLabel: "faster runs",
      speedBaseline: "Baseline (100% duration)",
      speedAfter: "58% duration (1/1.72) · 1.72× speedup",
      vramValue: "13.7×",
      vramLabel: "lower peak VRAM",
      vramBaseline: "Baseline (100% GPU VRAM)",
      vramAfter: "7.3% memory (1/13.7) · ~1 GB",
      allHeadline: "1.72× faster · 13.7× less VRAM",
      allDetail: "Cut wall-clock runtime and reduced peak VRAM down to ~1 GB with preserved accuracy.",
      speedHeadline: "1.72× faster",
      speedDetail: "Training run duration dropped to 58.1% (1/1.72) of the initial Kaggle T4 Qwen2 baseline.",
      vramHeadline: "13.7× lower VRAM",
      vramDetail: "Peak GPU memory dropped to ~1 GB — 7.3% (1/13.7) of baseline footprint.",
      metricTabs: {
        all: "Both metrics",
        speed: "Run duration",
        vram: "Peak VRAM",
      },
      myRoleTitle: "My direct contribution in Team Toak",
      myRoleBody:
        "Authored fused Triton GPU kernels (@triton.jit: RMSNorm, RoPE, LoRA dropout, gated activation, NF4 dequant, and chunked head loss) and profiled runtime/VRAM on Kaggle T4 (90.6s → 52.8s, 14,345 → 1,045 MiB, 10/10 harness checks).",
      metricMeaningTitle: "Why this matters in practice",
      metricMeaningBody:
        "Fits Qwen2 fine-tuning into ~1 GB peak VRAM on a free 16 GB Kaggle T4 (eval loss 2.04966 → 2.04963) while running 1.72× faster.",
      teamResultShort: "Team Toak: 90.6s → 52.8s (1.72×) · 14,345 → 1,045 MiB (13.7×)",
      myContributionShort: "My contribution: Triton GPU kernels (@triton.jit) & T4 profiling",
      stack: ["Python", "Triton", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
      caseChain: {
        task: "Goal: reduce run duration and fit Qwen2 QLoRA fine-tuning on a single Kaggle T4 GPU without dropping accuracy.",
        action: "Built: repeatable Kaggle T4 QLoRA benchmark configs and per-iteration runtime & peak VRAM profiling.",
        check: "Verified: baseline vs tuned runs recorded 1.72× speedup and 13.7× lower peak VRAM (~1 GB).",
        code: "Comparison chart below & DecentrathonChart.tsx in Aspart7/temirlan-about",
      },
    },
    securityAuditor: {
      eyebrow: "Working Report · Zero-dependency Python CLI",
      title: "Web Security Headers Auditor",
      summary:
        "Select any finding from the /vulnerable JSON report or toggle to /hardened to strike through resolved findings and sweep the score gauge from 0 to 100/100 A+ (4/4 unittest).",
      repoLabel: "Source & sample reports",
      tabVulnerable: "/vulnerable",
      tabHardened: "/hardened",
      scoreVulnerable: "Score: 0 / 100 · Grade F · Apache/2.4.49",
      scoreHardened: "Score: 100 / 100 · Grade A+ · Hardened verified",
      vulnerableCaption: "Selected target: /vulnerable (vulnerable_report.json)",
      hardenedCaption: "Selected target: /hardened (hardened_report.html)",
      selectRowHint: "Click any finding row to inspect its OWASP classification and fix",
      evidenceLabel: "Observed response evidence",
      remediationLabel: "Recommended fix",
      owaspLabel: "Classification",
      fixHeaderLabel: "Header configuration",
      vulnerableFindings: VULNERABLE_FINDINGS_EN,
      hardenedChecks: HARDENED_CHECKS_EN,
    },
    timelineSection: {
      eyebrow: "Chronology 2023 — 2027",
      title: "Experience & Education",
      items: [
        {
          period: "Summer 2026",
          kind: "experience",
          kindLabel: "Internship",
          title: "IT Support & AI Projects Intern",
          org: "College of Management LLP, Astana",
          summary:
            "Configured and maintained 10+ Windows workstations and corporate LLM workspace accounts in an AI lab; structured student grade tables and assisted with syllabi.",
        },
        {
          period: "2026",
          kind: "project",
          kindLabel: "Project",
          title: "Telegram Audit Archiver",
          org: "Docker · Python · Telethon · SQLite",
          summary:
            "Containerized chat auditing service with thread-safe SQLite storage, TTL retention pruning, HTML escaping, env-only secrets, and non-root Dockerfile (4 unittest).",
          repoUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          repoLabel: "Repository",
        },
        {
          period: "2024 — June 2027",
          kind: "education",
          kindLabel: "University",
          title: "Astana IT University (AITU)",
          org: "B.Sc. in Cybersecurity (English-taught), 3rd Year",
          summary: "Network & web security, systems analysis, and applied AI tooling.",
        },
        {
          period: "2023 — 2024",
          kind: "education",
          kindLabel: "Transfer to IT",
          title: "Astana International University (AIU) × UIBE (Beijing)",
          org: "International Trade (Double-Degree, 1 Year)",
          summary: "English & introductory Mandarin coursework before transferring to AITU.",
        },
        {
          period: "Class of 2023",
          kind: "education",
          kindLabel: "Lyceum",
          title: "Astana Bilim-Innovation Lyceum (BIL)",
          org: "High School Diploma (STEM)",
          summary: "Mathematics, physics, and English-medium STEM curriculum.",
        },
      ],
      certsTitle: "Verified Certificates",
      verifyLabel: "Verify",
      certs: SHARED_CERTS,
    },
    goalsAndAbout: {
      goalsTitle: "Engineering Focus & Goals",
      whyTeamPrefix: "Built and shipped across",
      whyTeamMorphList: ["4 full locales (RU / EN / KK / ZH)"],
      whyTeamSuffix:
        "with Intl.Segmenter support and mobile-safe layouts. Looking to grow as an AI Product Engineer shipping end-to-end features through mentor code reviews.",
      goals: [
        "Ship end-to-end features using Next.js, TypeScript & Playwright; local modules tested with Firebase & Stripe",
        "Keep multi-language layouts crisp across desktop and mobile viewports",
        "Work via focused branches, small PRs, and verifiable deployments",
      ],
      languagesTitle: "Languages",
      languages: [
        { name: "Russian", level: "Native (C2)" },
        { name: "Kazakh", level: "Advanced (C1)" },
        { name: "English", level: "Upper-Intermediate (B2)" },
        { name: "Chinese", level: "Elementary (AIU / UIBE)" },
      ],
      livingDetailLabel: "Beyond code",
      livingDetailText:
        "Member of AITU varsity basketball and arm wrestling teams — used to consistent training and team execution.",
      contactTitle: "Get in touch",
      contactSub: "Fastest response on Telegram @yobxes or email.",
    },
    brief: {
      statusBadge: "Open to Intern & Junior roles (AI / Frontend / AppSec)",
      name: "Temirlan Rakhym",
      roleTitle: "3rd-Year Cybersecurity Student (AITU, English-taught) · AI Product & Web",
      location: "Astana · Remote / flexible 20–30 h/wk",
      intro:
        "I build practical web apps and AI tools that help teams catch UX, form, and security issues before launch. Comfortable working remote or flexible 20–30 h/wk alongside university, and shipping cleanly through small PRs.",
      downloadCvBtn: "Download CV",
      cvLangLabel: "PDF:",
      cvPdfNote: "Resume PDFs (RU & EN); Print outputs the live 1-page A4 sheet with QR code.",
      printPdfBtn: "Print / 1-Page A4 PDF",
      contactBtn: "Message",
      projectsBtn: "Open Portfolio",
      copyLinkBtn: "Share link",
      copiedLink: "Copied ?view=brief&lang=en",
      copiedEmailBtn: "Copy Email",
      portfolioSwitchBtn: "Open Portfolio view",
      qrCaption: "Scan for live Portfolio",
      topFacts: [
        {
          label: "Live 3-in-1 service",
          value: "Scans any site in 5 sec: 1280×800 UX pins, OWASP A+ & form checks",
          href: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=en`,
        },
        {
          label: "Decentrathon 6.0 hackathon",
          value: "Sped up AI model training by 1.72× and cut GPU memory by 13.7×",
          href: "#decentrathon",
        },
        {
          label: "4 locales, tests & Git PRs",
          value: "Shipped RU/EN/KK/ZH UI, Playwright E2E checks & clean PR history",
          href: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr",
        },
      ],
      kpiStrip: [
        "Pre-Release Auditor 3-in-1: 26 tests · OWASP Grade A+",
        "Decentrathon 6.0 (Team Toak): 1.72× speedup · 13.7× less VRAM",
        "4 shipped locales (RU/EN/KK/ZH)",
        "6 verifiable certificates",
      ],
      fitMatrixTitle: "Role Fit Matrix (Requirement → Verified Proof)",
      fitMatrixRows: [
        {
          requirement: "Production Next.js & Vercel shipping",
          proofLabel: "Pre-Release Site Auditor (3-in-1)",
          proofHref: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=en`,
          note: "Unified live studio without login; 26 automated tests; locally tested Firebase Auth & Stripe",
        },
        {
          requirement: "UI Localization (4 locales: RU/EN/KK/ZH)",
          proofLabel: "RU / EN / KK / ZH + Intl.Segmenter",
          proofHref: "/?lang=zh",
          note: "4 full locales in this portfolio verified across 360–430px viewports with zero clipping",
        },
        {
          requirement: "Git discipline: branches, PRs & code review",
          proofLabel: "GitHub PRs #1–#7 across repos",
          proofHref: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr",
          note: "Small branches, conventional commits & Vercel preview deployments",
        },
        {
          requirement: "AI coding workflows (Claude Code / Gemini)",
          proofLabel: "Claude API & Claude Code Certificates",
          proofHref: "https://academy.claude.com/verify/2f8a615116ee39c63bb5ec7b3238f6ad",
          note: "Deterministic DOM normalization & schema-verified AI critique",
        },
        {
          requirement: "Testing & security attention to detail",
          proofLabel: "Playwright E2E + OWASP Grade A+",
          proofHref: PRE_RELEASE_REPO_URL,
          note: "Automated DOM rect verification, A4 print checks & OWASP security header grading",
        },
      ],
      sectionTitles: {
        featuredProject: "Featured Project (3-in-1)",
        moreProjects: "Other Projects",
        keyProjects: "Key Projects",
        experience: "Experience & Practice",
        skills: "Applied Stack",
        education: "Education",
        languages: "Languages",
        certificates: "Certificates (verify)",
        contact: "Direct Contacts",
        detailsOpen: "Tech details",
        detailsClose: "Hide",
        provenLabel: "Used in:",
      },
      keyProjects: [
        {
          id: "pre-release-auditor",
          title: "Pre-Release Site Auditor — Unified 3-in-1 Web Auditor",
          period: "2026 · Next.js 15 / TypeScript / Playwright / OWASP",
          badge: "3-in-1 · Live (OWASP A+)",
          modules: [
            "01 · 1280×800 UX Pins",
            "02 · OWASP Security (A+..F)",
            "03 · E2E Form & API Lab",
          ],
          oneLineContribution:
            "Unified three earlier projects (FunnelLens UX audit, OWASP header scanner, and E2E form checker) into one live web service. Paste any URL to get a real 1280×800 screenshot with UX pins, a live security grade (A+..F) with copy-ready fixes, and runtime checks.",
          proofLabel: "Open live auditor ↗",
          proofUrl: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=en`,
          secondaryProofLabel: "View code ↗",
          secondaryProofUrl: PRE_RELEASE_REPO_URL,
          details: [
            "Architecture: headless Chromium 1280×800 with normalized getBoundingClientRect() pins (ex-FunnelLens), SSRF guard + OWASP grading (Set-Cookie, CSP, HSTS, COOP) with Next.js/Nginx snippets, isolated Playwright E2E stand (0 → 1) + API contract & lockfile (minimist@1.2.5) audit. Covered by 26 Vitest tests; merged module repos: github.com/Aspart7/funnellens & web-security-auditor.",
          ],
        },
        {
          id: "decentrathon",
          title: "Decentrathon 6.0 — AI Engineering (Team Toak)",
          period: "Oct 2026 · Astana Hub",
          badge: "1.72× / 13.7× · Certified",
          oneLineContribution:
            "Kazakhstan's largest hackathon (Oct 30–31, 2026). Sped up Qwen2 model training by 1.72× and cut peak GPU memory by 13.7× (~1 GB instead of 14.3 GB) with preserved accuracy so heavy models train on consumer GPUs.",
          proofLabel: "See chart in Portfolio",
          proofUrl: "#decentrathon",
          secondaryProofLabel: "Kaggle Notebook ↗",
          secondaryProofUrl: DECENTRATHON_KAGGLE_URL,
          details: [
            "Participant certificate HCK-2026-Z63MNW94 · Authored 6 @triton.jit GPU kernels (RMSNorm, RoPE, MLP, NF4, LoRA dropout, head CE) & profiled Kaggle T4 runs (90.6s → 52.8s, 14,345 → 1,045 MiB peak, eval loss 2.04963, 10/10 checks).",
          ],
        },
        {
          id: "telegram-archiver",
          title: "Telegram Audit Archiver",
          period: "2026 · Python / Docker / SQLite",
          badge: "Backend · 4 tests",
          oneLineContribution:
            "Server bot for team chats: automatically records message edits and deletions, cleans up expired logs by schedule (TTL), and runs in an isolated Docker container.",
          proofLabel: "GitHub ↗",
          proofUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          details: [
            "Thread-safe SQLite storage, env-only secrets, HTML escaping, non-root Dockerfile, healthcheck & 4 unittest specs.",
          ],
        },
      ],
      experience: [
        {
          id: "college-intern",
          title: "IT Support & AI Projects Intern",
          org: "College of Management LLP, Astana",
          period: "Summer 2026",
          summary:
            "Maintained 10+ Windows workstations and corporate AI accounts in an on-site AI lab, organized student grade datasets, and helped instructors automate course syllabi.",
          details: ["Windows administration, PowerShell, and practical LLM workflows."],
        },
        {
          id: "open-source-practice",
          title: "Product Engineering & Open Source",
          org: "GitHub @Aspart7 · Astana",
          period: "2025 — 2026",
          summary:
            "End-to-end delivery from idea to Vercel production: 4-language UI, APIs, Playwright/Vitest test suites, OWASP A+ hardening, and PR-based Git workflow.",
          details: ["Also tested Firebase Auth and Stripe webhook modules locally."],
        },
      ],
      skillGroups: [
        {
          title: "Web & Frontend",
          items: "Next.js 15, React, TypeScript, Tailwind CSS, HTML/CSS, i18n (RU/EN/KK/ZH)",
          provenIn: "Pre-Release Site Auditor (3-in-1), temirlan-about",
        },
        {
          title: "AI, Testing & Security",
          items: "Claude Code, Claude API, MCP, Gemini API, Playwright E2E, Vitest, OWASP (CSP/HSTS/Cookie), Python, Docker, SQLite",
          provenIn: "Pre-Release Site Auditor, Telegram Archiver, certificates",
        },
        {
          title: "Git Workflow & ML",
          items: "Git, GitHub PRs / Code Review, Vercel, PyTorch, QLoRA (Kaggle T4 profiling)",
          provenIn: "Decentrathon 6.0 (Team Toak), open-source repos",
        },
      ],
      readiness: {
        title: "About Me, Schedule & Source Code",
        rows: [
          {
            label: "Availability",
            value: "Astana (UTC+5) · Remote or flexible hybrid · 20–30 hrs/wk (fits cleanly with 3rd year at AITU) · immediate start.",
          },
          {
            label: "How I work",
            value: "Focused on turning ideas into live, testable browser tools rather than staying theoretical. Small PRs and ready for a test task.",
          },
          {
            label: "Team & beyond code",
            value: "Interviews in EN / RU / KK · AITU varsity basketball & arm wrestling teams — disciplined in team execution.",
          },
          {
            label: "Phone & Telegram",
            value: "+7 707 733 77 38 · Telegram @yobxes · tamerlanrakhim135@gmail.com",
          },
        ],
        reposTitle: "Repositories:",
      },
      contactSub: "Telegram @yobxes, +7 707 733 77 38, email, and GitHub.",
    },
    palette: {
      dialogLabel: "Quick search for projects, resume, and languages",
      placeholder: "Search projects, resume, contacts, or languages...",
      empty: "No matching results",
      groups: {
        mode: "Mode",
        projects: "Projects",
        resume: "Resume & CV",
        contacts: "Contacts",
        languages: "Language",
      },
      items: {
        switchPortfolio: "Switch to Portfolio view",
        switchBrief: "Switch to Recruiter Brief (HR) view",
        jumpFunnellens: "Hero — Pre-Release Site Auditor (0 → 1 lead)",
        jumpActivity: "Recent Engineering Activity (GitHub + Astana)",
        jumpDomPipeline: "Break-the-pin test (1280 → 390) & pipeline",
        openFullReport: "Open friction.fields report in FunnelLens",
        jumpDecentrathon: "Decentrathon 6.0 — runtime & VRAM chart",
        jumpSecurity: "Web Security Headers Auditor — 0→100 gauge",
        jumpTimeline: "Timeline: experience, projects & education",
        jumpBriefProjects: "Role Fit Matrix & Projects (HR view)",
        jumpBriefExperience: "Experience & Stack (HR view)",
        jumpBriefEducation: "Education & Certificates (HR view)",
        downloadCvRu: "Download CV PDF (Russian, A4)",
        downloadCvEn: "Download CV PDF (English, A4)",
        printPdf: "Print / 1-Page A4 PDF with QR Code",
        copyBriefLink: "Share direct Recruiter Brief link",
        openTelegram: "Open Telegram (@yobxes)",
        sendEmail: "Send Email (tamerlanrakhim135@gmail.com)",
        copyEmail: "Copy Email address",
        openGithub: "Open GitHub (github.com/Aspart7)",
      },
      closeHint: "ESC",
    },
    footer: "Temirlan Rakhym · Next.js 15, TypeScript, Tailwind CSS · 2026",
  },

  kk: {
    nav: {
      projects: "Жобалар",
      experience: "Тәжірибе",
      contacts: "Байланыс",
      funnellens: "FunnelLens",
      activity: "GitHub лентасы",
      domPipeline: "Пин механикасы",
      decentrathon: "Decentrathon",
      security: "HTTP аудитор",
      timeline: "Тәжірибе",
      briefKeyProjects: "Жобалар",
      briefExperience: "Тәжірибе",
      briefSkills: "Дағдылар",
      briefEducation: "Білім",
      cmdHint: "Іздеу",
      reduceMotion: "Анимацияны азайту",
      reduceMotionActive: "Анимация азайтылды",
      langSwitcherLabel: "Сайт тілін таңдау",
      manualCopyLabel: "Қолмен көшіріңіз",
      manualCopyCloseLabel: "Көшіру терезесін жабу",
    },
    modeSwitch: {
      ariaLabel: "Көру режимін ауыстыру",
      portfolioLabel: "Портфолио",
      portfolioShort: "Портфолио",
      briefLabel: "Рекрутерге",
      briefShort: "HR",
    },
    hero: {
      eyebrow: "AI Product & Security · AITU 3-курс · Астана",
      name: "Темірлан Рахым",
      intro:
        "Веб-қызметтер мен релиз алдындағы бірыңғай сайт аудиторын жасаймын: нақты Chromium 1280×800, OWASP және E2E форма тексерісі.",
      introMobile:
        "Веб-қызметтер мен сайт аудиторын жасаймын: Chromium 1280×800, OWASP және E2E форма тексерісі.",
      ctaPrimary: "Тікелей 3-і-1 аудиторды ашу",
      ctaTelegram: "Telegram-ға жазу",
      ctaBrief: "Рекрутерге",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "Email көшірілді",
      copiedTelegram: "Telegram @yobxes көшірілді",
      location: "Астана · Қашықтан",
      layerScreen: "01-қабат · Live Chromium 1280×800",
      layerDom: "02-қабат · OWASP Grade C → A+",
      layerNote: "03-қабат · UX-пиндер және E2E 0 → 1",
      pinCtaHint: "Дәлелді ашу үшін пинді басыңыз →",
    },
    activity: {
      eyebrow: "Симуляция емес · GitHub REST API (ISR 3600с)",
      title: "Соңғы инженерлік белсенділік",
      subtitle: "4 ашық репозиторийден алынған нақты коммиттер мен PR-лар.",
      liveBadge: "GitHub API · live",
      fallbackBadge: "Сақталған GitHub снапшоты",
      clockLabel: "Астана (UTC+5)",
      telegramStatus: "Telegram @yobxes-те жауап беремін",
      viewCommit: "Коммит",
    },
    preReleaseDemo: {
      projectName: "Pre-Release Site Auditor · 3-і-1 Студия",
      browserUrl: "pre-release-auditor.vercel.app/?url=https%3A%2F%2Fwww.phishingbox.com&lang=kk",
      layerScreen: "01-қабат · Chromium 1280×800",
      layerDom: "02-қабат · OWASP C → A+",
      layerNote: "03-қабат · 60 → 100",
      pinQuestion: "Grade C (60) → A+ (100)?",
      beforeBadge: "Тікелей скан · Grade C",
      afterBadge: "Тікелей скан · Grade A+",
      beforeStateLabel: "Дейін (C · 60)",
      afterStateLabel: "Кейін (A+ · 100)",
      uiShownLabel: "Студия: 1280×800 + OWASP + UX",
      runSourceNote: "pre-release-auditor.vercel.app тікелей кадры",
      standUiCaption: "",
      headlineBefore: "OWASP 60/100 · UX 92/100",
      headlineAfter: "OWASP 100/100 · UX 100/100",
      subtitleBefore:
        "phishingbox.com сайтында 3 тақырып жоқ; Grade A+-пен салыстырыңыз.",
      subtitleAfter:
        "temirlan-about.vercel.app барлық тақырып пен UX бойынша 100/100 (Grade A+).",
      traceSequence: "URL → Headless Chromium (1280×800) → OWASP + UX + E2E",
      idleHint:
        "Grade C / A+ ауыстырыңыз немесе 1280×800 кадр слайдерін жылжытыңыз.",
      toggleToAfterLabel: "Grade A+-пен салыстыру",
      toggleToBeforeLabel: "Grade C-ке оралу",
      compactBeforeLabel: "C · 60",
      compactAfterLabel: "A+ · 100",
      storageCounterLabel: "OWASP Score:",
      openFullReportLabel: "Тікелей URL аудитін ашу",
      tabSecurityLabel: "E2E 0 → 1: API және minimist",
      tabParamsLabel: "E2E 0 → 1: cookie, CSP, nosniff",
      detailsToggleLabel: "Бірыңғай аудитор қалай істейді",
      howItWorksLabel: "Төменде кез келген URL-ді тексеру ↓",
      repoLabel: "GitHub коды ↗",
      mobileBannerText: "Live Chromium + OWASP",
      mobileFormTitle: "Pre-Release Studio (3-і-1: UX · OWASP · E2E)",
      caseChain: {
        task: "Міндет: тікелей Chromium UX-пинін, OWASP талдауын және E2E форма тексерісін бір құралда біріктіру.",
        action: "Не істедім: SSRF-қорғалған Chromium (1280×800), OWASP бағалауын және 0 → 1 E2E форма модулін біріктірдім.",
        check: "Қалай тексердім: Vitest тестілері, нақты домендерде Chromium прогоны және 0 → 1 / HTTP 503 сценарийлері.",
        code: "Репозиторий: Aspart7/pre-release-auditor",
      },
    },
    funnelDemo: {
      eyebrow: "Ашық демо · тіркелусіз және Gemini-сіз",
      title: "Пин қажетті элементке қалай түседі",
      leadSentence:
        "Келушіге өтінім қалдыруға не кедергі болатынын тікелей скриншотта көрсетеді.",
      zeroAuthTag: "Ашық демо · 1280×800",
      modeOriginal: "Бастапқы экран",
      modeFixed: "Түзетілген нұсқа",
      pinQuestion: "Бұл жерде телефон неге керек?",
      ruleBadge: "friction.fields · -8 балл",
      explanationTitle: "Келуші неге кідіреді",
      explanationBody: "Адам өнімді әлі көрмеген, ал одан қазірдің өзінде нөмір сұрайды.",
      showFixBtn: "Түзетуді көрсету",
      showOriginalBtn: "Бастапқы күйіне қайту",
      wipeSliderLabel: "Бастапқы мен түзетілген нұсқаны салыстыру шекарасы",
      originalBadge: "Бастапқы",
      fixedBadge: "Түзетілген",
      phoneLabel: "Work phone *",
      phoneValue: "+1 (555) 014-2200",
      emailLabel: "Work email",
      emailValue: "finance@company.com",
      emailHelper: "Міндетті қоңыраусыз қолжетімді",
      ctaBefore: "Continue",
      ctaAfter: "Open sample approval flow",
      openFullReport: "Толық есеп",
      openLiveApp: "Барлық FunnelLens",
      githubRepo: "GitHub",
      howPinLandsLink: "Пинді бұзып көр ↓",
      idleHint: "Дәлелді және «дейін / кейін» салыстыруын көру үшін Work phone * жанындағы пинді басыңыз.",
      technicalDetailsToggle: "Техникалық деректер",
      beforeStateLabel: "Дейін (телефон өрісі)",
      afterStateLabel: "Кейін (қоңыраусыз қолжетім)",
      afterResultSummary: "Телефон орнына жұмыс email қалдырылды, келуші демоға бірден өтеді.",
      pinStepsHeading: "Пин қажетті элементке қалай түседі",
      pinStepsSubheading:
        "«Пинді бұзып көр» интерактивы + capture.ts → rubric.ts → PinCanvas.tsx ағыны",
      breakPinTitle: "Пинді бұзып көр: фрейм ені",
      breakPinHint: "Енді 1280-ден 390 px-ке тартыңыз — пин Work phone * өрісінен жылжымайды.",
      widthSliderLabel: "LedgerLane кадр ені",
      pinLockedBadge: "Пин #ll-phone-field өрісінде бекітілген",
      pinSteps: [
        {
          id: "element",
          stepNumber: "01",
          label: "Элемент",
          title: "1. Элемент — нақты DOM түйінін оқу",
          description:
            "Headless Chromium (capture.ts) форма өрістерінен ll-phone-field үшін getBoundingClientRect() өлшемін алады.",
          codeRef: "capture.ts · el.getBoundingClientRect()",
          calloutTitle: "Табылған түйін",
          calloutValue: "ll-phone-field · 358×48 px (1280×800)",
        },
        {
          id: "coords",
          stepNumber: "02",
          label: "Координаттар",
          title: "2. Координаттар — кадр пайызына аудару",
          description:
            "Өлшемдер xPct / yPct / wPct / hPct болып нормаланады, ал rubric.ts server-side элемент ID-ін тексереді.",
          codeRef: "rubric.ts · normalizeAndScoreAudit()",
          calloutTitle: "Кадр үлесі",
          calloutValue: "xPct: 6.25% · yPct: 45.5% · wPct: 28% · hPct: 6%",
        },
        {
          id: "pin",
          stepNumber: "03",
          label: "Пин",
          title: "3. Пин — aspect-[16/10] үстіне бекіту",
          description:
            "PinCanvas.tsx пинді % бойынша қояды — 390px телефонында да, 1440px экранында да жылжымайды.",
          codeRef: "PinCanvas.tsx · pinX = xPct + min(wPct*0.25, 6)",
          calloutTitle: "Маркер орны",
          calloutValue: "left: 12.25% · top: 45.5%",
        },
      ],
      caseChain: {
        task: "Міндет: экран ені өзгергенде ескерту пиндері жылжып кетпеуі үшін нақты DOM элементіне бекіту.",
        action: "Не істедім: capture.ts арқылы DOM шекарасын өлшеу, rubric.ts-те пайызға келтіру және PinCanvas қабатын жасадым.",
        check: "Қалай тексердім: LedgerLane ашық демосында 1280px-ден 390px-ке дейін қысу тестін өткіздім.",
        code: "Репозиторий: Aspart7/funnellens және DomPipelineWorkbench.tsx",
      },
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel Challenge · Astana Hub · Қазан 2026",
      title: "Qwen2 QLoRA оңтайландыруы (Team Toak)",
      period: "Қазан 2026",
      teamBadge: "Базалық іске қосумен салыстыру (дәлдік сақталды)",
      experimentTitle: "Команда эксперименті",
      experimentBody:
        "Бір Kaggle T4 GPU-да Qwen2 QLoRA оқыту пайплайнын оңтайландырып, әр итерацияны бастапқы прогонмен (100%) салыстырдық.",
      baselineTitle: "Орындалу уақыты және VRAM шығыны",
      baselineNote: "Салыстыру базасы (100%): оңтайландырусыз Kaggle T4 GPU прогоны",
      speedValue: "1,72×",
      speedLabel: "жылдамдық өсімі",
      speedBaseline: "База (100% уақыт)",
      speedAfter: "58% уақыт (1/1.72) · 1,72× жылдам",
      vramValue: "13,7×",
      vramLabel: "аз VRAM шығыны",
      vramBaseline: "База (100% GPU жады)",
      vramAfter: "7,3% (1/13.7) · ~1 ГБ VRAM",
      allHeadline: "1,72× жылдам · 13,7× аз VRAM",
      allDetail: "Сапаны сақтай отырып орындалу уақытын қысқартып, VRAM шығынын ~1 ГБ деңгейіне түсірдік.",
      speedHeadline: "1,72× жылдам",
      speedDetail: "Kaggle T4 GPU-да прогон уақыты бастапқы күйінің 58,1%-ына дейін қысқарды.",
      vramHeadline: "13,7× аз VRAM",
      vramDetail: "Пиктік видеожад ~1 ГБ дейін (базаның 7,3%-ы) төмендеді.",
      metricTabs: {
        all: "Екі метрика",
        speed: "Уақыт",
        vram: "VRAM жады",
      },
      myRoleTitle: "Toak командасындағы менің жеке үлесім",
      myRoleBody:
        "Triton GPU-кернелдерін (@triton.jit: RMSNorm, RoPE, LoRA dropout, gated activation, NF4 dequant және chunked head loss) жазып, Kaggle T4-те уақыт пен VRAM өлшедім (90.6с → 52.8с, 14 345 → 1 045 MiB, 10/10 тексеріс).",
      metricMeaningTitle: "Бұл тәжірибеде не береді",
      metricMeaningBody:
        "Qwen2 дообучениесін тегін 16 ГБ Kaggle T4 видеокартасында ~1 ГБ VRAM шегіне сыйдырып (eval loss 2.04966 → 2.04963), циклді 1,72 есе жылдамдатады.",
      teamResultShort: "Toak командасы: 90.6с → 52.8с (1,72×) · 14 345 → 1 045 MiB (13,7×)",
      myContributionShort: "Менің үлесім: Triton GPU-кернелдер (@triton.jit) және T4 өлшемдері",
      stack: ["Python", "Triton", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
      caseChain: {
        task: "Міндет: дәлдікті жоғалтпай Qwen2 QLoRA уақытын қысқарту және бір Kaggle T4 GPU жадына сыйдыру.",
        action: "Не істедім: Toak командасында қайталанатын QLoRA іске қосуларын баптап, уақыт пен пиктік VRAM-ды өлшедім.",
        check: "Қалай тексердім: бастапқы және оңтайландырылған прогондар салыстырылды (1,72× жылдам, 13,7× аз VRAM, ~1 ГБ).",
        code: "Төмендегі график және DecentrathonChart.tsx (Aspart7/temirlan-about)",
      },
    },
    securityAuditor: {
      eyebrow: "Жұмыс есебі · Сыртқы кітапханасыз Python CLI",
      title: "Web Security Headers Auditor",
      summary:
        "/vulnerable есебінің жолын басыңыз немесе /hardened күйіне ауысып, шешілген ақауларды сызып тастап, 100/100 (A+) гейджін көріңіз (4/4 unittest).",
      repoLabel: "Код және есептер GitHub-та",
      tabVulnerable: "/vulnerable",
      tabHardened: "/hardened",
      scoreVulnerable: "Score: 0 / 100 · Grade F · Apache/2.4.49",
      scoreHardened: "Score: 100 / 100 · Grade A+ · Қорғаныс қосылған",
      vulnerableCaption: "Таңдалған стенд: /vulnerable (vulnerable_report.json)",
      hardenedCaption: "Таңдалған стенд: /hardened (hardened_report.html)",
      selectRowHint: "Сол жақтағы жолды басыңыз — OWASP ережесі мен шешімі ашылады",
      evidenceLabel: "Сервер жауабынан дәлел",
      remediationLabel: "Түзету ұсынысы",
      owaspLabel: "Санат",
      fixHeaderLabel: "Қажетті HTTP тақырыбы",
      vulnerableFindings: VULNERABLE_FINDINGS_EN,
      hardenedChecks: HARDENED_CHECKS_EN,
    },
    timelineSection: {
      eyebrow: "Хронология 2023 — 2027",
      title: "Тәжірибе және білім",
      items: [
        {
          period: "Жаз 2026",
          kind: "experience",
          kindLabel: "Тағылымдама",
          title: "IT-қолдау және AI-жобалар стажёры",
          org: "«Басқару колледжі» ЖШС, Астана",
          summary:
            "AI-зертханада 10+ Windows станциясы мен корпоративтік LLM аккаунттарын баптап, үлгерім кестелерін жүйеледім.",
        },
        {
          period: "2026",
          kind: "project",
          kindLabel: "Жоба",
          title: "Telegram Audit Archiver",
          org: "Docker · Python · Telethon · SQLite",
          summary:
            "Модерацияланатын чаттарға арналған Docker сервис: ағынға қауіпсіз SQLite, TTL тазалау, HTML экрандау және non-root Dockerfile (4 unittest).",
          repoUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          repoLabel: "Репозиторий",
        },
        {
          period: "2024 — Маусым 2027",
          kind: "education",
          kindLabel: "Университет",
          title: "Astana IT University (AITU)",
          org: "Бакалавриат: Киберқауіпсіздік (ағылшын тілінде), 3-курс",
          summary: "Желілік және веб-қауіпсіздік, жүйелік талдау, қолданбалы AI.",
        },
        {
          period: "2023 — 2024",
          kind: "education",
          kindLabel: "IT-ға ауысу",
          title: "Astana International University (AIU) × UIBE (Бейжің)",
          org: "Халықаралық сауда (Double-Degree, 1-курс)",
          summary: "IT бағытына ауысқанға дейінгі ағылшын және қытай тілдері.",
        },
        {
          period: "2023 түлегі",
          kind: "education",
          kindLabel: "Лицей",
          title: "Астана БІЛІМ-ИННОВАЦИЯ лицейі (БИЛ)",
          org: "Орта білім (STEM)",
          summary: "Математика мен физика бағыты.",
        },
      ],
      certsTitle: "Расталған сертификаттар",
      verifyLabel: "Тексеру",
      certs: SHARED_CERTS,
    },
    goalsAndAbout: {
      goalsTitle: "Инженерлік бағыт пен мақсат",
      whyTeamPrefix: "Практикада іске асырғаным —",
      whyTeamMorphList: ["4 толық локаль (RU / EN / KK / ZH)"],
      whyTeamSuffix:
        "Intl.Segmenter қолдауымен және мобильді мінсіз орналасумен. AI Product Engineer ретінде ментор ревьюімен өнімдер шығарғым келеді.",
      goals: [
        "Next.js, TypeScript және Playwright арқылы релиз жасау; Firebase пен Stripe модульдері тестпен жабылған",
        "Көптілді интерфейстерді компьютер мен телефонда мінсіз ұстау",
        "Қысқа PR мен нақты тексерілген деплой арқылы жұмыс істеу",
      ],
      languagesTitle: "Тілдер",
      languages: [
        { name: "Орыс тілі", level: "Ана тілі (C2)" },
        { name: "Қазақ тілі", level: "Жетік (C1)" },
        { name: "Ағылшын тілі", level: "Upper-Intermediate (B2)" },
        { name: "Қытай тілі", level: "Бастапқы (AIU / UIBE)" },
      ],
      livingDetailLabel: "Кодтан тыс",
      livingDetailText:
        "AITU баскетбол және армрестлинг құрама командаларында ойнаймын — командалық тәртіп пен тұрақты жаттығуға үйренгенмін.",
      contactTitle: "Байланыс",
      contactSub: "Ең жылдам жауап Telegram @yobxes немесе пошта арқылы.",
    },
    brief: {
      statusBadge: "Тағылымдамаға және Junior (AI / Frontend / AppSec) рөлдеріне ашықпын",
      name: "Темірлан Рахым",
      roleTitle: "AITU 3-курс студенті (Киберқауіпсіздік, ағылшынша) · AI Product & Web",
      location: "Астана · Қашықтан / икемді 20–30 сағ/апта",
      intro:
        "Командаларға сайтты қатесіз және қауіпсіз іске қосуға көмектесетін веб-сервистер мен AI-құралдар жасаймын. Оқумен қатар қашықтан немесе икемді графикте жұмыс істеуге дайынмын.",
      downloadCvBtn: "Түйіндемені жүктеу",
      cvLangLabel: "PDF:",
      cvPdfNote: "RU/EN PDF түйіндемесі; басып шығару QR-коды бар 1 беттік A4 жасайды.",
      printPdfBtn: "Басып шығару / 1 бет A4",
      contactBtn: "Жазу",
      projectsBtn: "Портфолио режимі",
      copyLinkBtn: "Сілтемемен бөлісу",
      copiedLink: "?view=brief&lang=kk көшірілді",
      copiedEmailBtn: "Email көшіру",
      portfolioSwitchBtn: "«Портфолио» режимін ашу",
      qrCaption: "Портфолиоға QR",
      topFacts: [
        {
          label: "3-і-1 тікелей сервис",
          value: "Кез келген сайтты 5 сек тексереді: 1280×800 экран, OWASP A+ және формалар",
          href: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=ru`,
        },
        {
          label: "Decentrathon 6.0 хакатоны",
          value: "AI-модель оқытуын 1,72× жылдамдатып, GPU жадын 13,7× қысқарттық",
          href: "#decentrathon",
        },
        {
          label: "4 тіл, тесттер және Git PR",
          value: "RU/EN/KK/ZH портфолио, Playwright автотесттері және таза PR тарихы",
          href: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr",
        },
      ],
      kpiStrip: [
        "Pre-Release Auditor 3-і-1: 26 тест · OWASP Grade A+",
        "Decentrathon 6.0 (Team Toak): 1,72× жылдам · 13,7× аз VRAM",
        "4 іске асқан локаль (RU/EN/KK/ZH)",
        "6 сертификат",
      ],
      fitMatrixTitle: "Вакансияға сәйкестік матрицасы (талап → дәлел)",
      fitMatrixRows: [
        {
          requirement: "Next.js пен Vercel өндірістік релиздері",
          proofLabel: "Pre-Release Site Auditor (3-і-1)",
          proofHref: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=ru`,
          note: "Тіркелусіз бірыңғай сервис; 26 автотест; Firebase Auth және Stripe жергілікті тесттерде",
        },
        {
          requirement: "Интерфейсті оқшаулау (4 тіл: RU/EN/KK/ZH)",
          proofLabel: "RU / EN / KK / ZH + Intl.Segmenter",
          proofHref: "/?lang=kk",
          note: "360–430px экрандарда сынусыз 4 толық тіл",
        },
        {
          requirement: "Git мәдениеті: тармақтар, PR, ревью",
          proofLabel: "GitHub PR #1–#7",
          proofHref: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr",
          note: "Таза тармақтар, Conventional Commits",
        },
        {
          requirement: "AI-воркфлоу (Claude Code / Gemini)",
          proofLabel: "Claude API + Claude Code сертификаттары",
          proofHref: "https://academy.claude.com/verify/2f8a615116ee39c63bb5ec7b3238f6ad",
          note: "DOM координаттарын нормалау және серверлік скоринг",
        },
        {
          requirement: "Тестілеу және қауіпсіздік детальдары",
          proofLabel: "Playwright E2E + OWASP Grade A+",
          proofHref: PRE_RELEASE_REPO_URL,
          note: "OWASP тақырыптары, DOM тексерістері",
        },
      ],
      sectionTitles: {
        featuredProject: "Негізгі жоба (3-і-1)",
        moreProjects: "Басқа жобалар",
        keyProjects: "Негізгі жобалар",
        experience: "Тәжірибе және практика",
        skills: "Қолданбалы стек",
        education: "Білім",
        languages: "Тілдер",
        certificates: "Сертификаттар",
        contact: "Байланыс",
        detailsOpen: "Техдеталь",
        detailsClose: "Жасыру",
        provenLabel: "Қолданылған:",
      },
      keyProjects: [
        {
          id: "pre-release-auditor",
          title: "Pre-Release Site Auditor — бірыңғай 3-і-1 веб-аудитор",
          period: "2026 · Next.js 15 / TypeScript / Playwright / OWASP",
          badge: "3-і-1 · Live (OWASP A+)",
          modules: [
            "01 · 1280×800 экран және UX-пиндер",
            "02 · OWASP қауіпсіздік (A+..F)",
            "03 · E2E форма мен API тесті",
          ],
          oneLineContribution:
            "Үш бұрынғы құралды (FunnelLens UX талдауы, OWASP сканері және E2E форма тексерісі) бір тікелей сервиске біріктірдім. Сілтемені енгізсеңіз, 5 секундта бірінші экран скриншотын, дайын түзету кодтарын және жұмыс істеу тексерісін береді.",
          proofLabel: "Тікелей аудиторды ашу ↗",
          proofUrl: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=ru`,
          secondaryProofLabel: "Кодты көру ↗",
          secondaryProofUrl: PRE_RELEASE_REPO_URL,
          details: [
            "Архитектурасы: headless Chromium 1280×800 (ex-FunnelLens), SSRF қорғауы + OWASP (Set-Cookie, CSP, HSTS, COOP) және Next.js/Nginx шешімдері, оқшауланған 0 → 1 E2E стенді, 26 Vitest тесті.",
          ],
        },
        {
          id: "decentrathon",
          title: "Decentrathon 6.0 — AI Engineering (Team Toak)",
          period: "Қазан 2026 · Astana Hub",
          badge: "1,72× / 13,7× · Сертификат",
          oneLineContribution:
            "Қазақстандағы ең ірі хакатон (30–31 қазан 2026). Qwen2 моделін оқытуды 1,72× жылдамдатып, бейнежад шығынын 13,7× азайттық (~1 ГБ орнына 14,3 ГБ).",
          proofLabel: "Графикті ашу",
          proofUrl: "#decentrathon",
          secondaryProofLabel: "Kaggle Notebook ↗",
          secondaryProofUrl: DECENTRATHON_KAGGLE_URL,
          details: [
            "Қатысушы сертификаты HCK-2026-Z63MNW94 · 6 @triton.jit GPU-кернелі және Kaggle T4 профильдеу (90.6с → 52.8с, 1 045 MiB, 10/10 тексеріс).",
          ],
        },
        {
          id: "telegram-archiver",
          title: "Telegram Audit Archiver",
          period: "2026 · Python / Docker / SQLite",
          badge: "Backend · 4 тест",
          oneLineContribution:
            "Жұмыс чаттарындағы түзетулер мен өшірулерді сақтайтын, ескі жазбаларды кестемен тазалайтын (TTL) және оқшауланған Docker-контейнерде істейтін бот.",
          proofLabel: "GitHub ↗",
          proofUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          details: ["Көп ағынды SQLite, env құпиялары, non-root Dockerfile және 4 unittest."],
        },
      ],
      experience: [
        {
          id: "college-intern",
          title: "IT-қолдау және AI-жобалар стажёры",
          org: "«Басқару колледжі» ЖШС, Астана",
          period: "Жаз 2026",
          summary:
            "AI-зертханада 10+ Windows компьютері мен корпоративті LLM аккаунттарын баптап, үлгерім кестелері мен оқу силлабустарын автоматтандырдым.",
          details: ["Windows, PowerShell және AI құралдарын тәжірибеде қолдану."],
        },
        {
          id: "open-source-practice",
          title: "Open-source және AI-жобалар тәжірибесі",
          org: "GitHub @Aspart7 · Астана",
          period: "2025 — 2026",
          summary:
            "Идеядан Vercel продакшнға дейінгі толық цикл: 4 тілді UI, API, Playwright/Vitest тесттері, OWASP A+ қорғанысы және Git PR үдерісі.",
          details: ["Жергілікті тесттерде Firebase Auth және Stripe модульдерін тексердім."],
        },
      ],
      skillGroups: [
        {
          title: "Веб және интерфейс",
          items: "Next.js 15, React, TypeScript, Tailwind CSS, HTML/CSS, RU/EN/KK/ZH локализация",
          provenIn: "Pre-Release Site Auditor (3-і-1), temirlan-about",
        },
        {
          title: "AI, автотест және қауіпсіздік",
          items: "Claude Code, Claude API, MCP, Gemini API, Playwright E2E, Vitest, OWASP, Python, Docker, SQLite",
          provenIn: "Pre-Release Site Auditor, Telegram Archiver, сертификаттар",
        },
        {
          title: "Команда және ML",
          items: "Git, GitHub PR / Code Review, Vercel, PyTorch, QLoRA (Kaggle T4)",
          provenIn: "Decentrathon 6.0 (Team Toak), ашық репозиторийлер",
        },
      ],
      readiness: {
        title: "Өзім туралы, жұмыс форматы және код",
        rows: [
          {
            label: "Формат және график",
            value: "Астана (UTC+5) · Қашықтан / икемді гибрид · аптасына 20–30 сағ (оқумен қатар) · бірден бастау.",
          },
          {
            label: "Жұмыс тәсілі",
            value: "Теориямен шектелмей, идеяны тексерілетін өнімге айналдырамын. Шағын PR-лар және тест тапсырмасына дайынмын.",
          },
          {
            label: "Команда және кодтан тыс",
            value: "Сұхбат KK / RU / EN · AITU баскетбол және армрестлинг құрамалары.",
          },
          {
            label: "Телефон және Telegram",
            value: "+7 707 733 77 38 · Telegram @yobxes · tamerlanrakhim135@gmail.com",
          },
        ],
        reposTitle: "Репозиторийлер:",
      },
      contactSub: "Telegram @yobxes, +7 707 733 77 38, пошта және GitHub.",
    },
    palette: {
      dialogLabel: "Жобалар, түйіндеме және тілдер бойынша жылдам іздеу",
      placeholder: "Жобалар, түйіндеме, байланыс немесе тіл бойынша іздеу...",
      empty: "Ештеңе табылмады",
      groups: {
        mode: "Режим",
        projects: "Жобалар",
        resume: "Түйіндеме және CV",
        contacts: "Байланыс",
        languages: "Тіл",
      },
      items: {
        switchPortfolio: "«Портфолио» режиміне ауысу",
        switchBrief: "«Рекрутерге» (HR) режиміне ауысу",
        jumpFunnellens: "Hero — Релиз алдындағы сайт аудиторы (0 → 1)",
        jumpActivity: "Соңғы инженерлік белсенділік (GitHub + Астана)",
        jumpDomPipeline: "Пинді бұзып көр (1280 → 390) және ағын",
        openFullReport: "FunnelLens-те friction.fields есебін ашу",
        jumpDecentrathon: "Decentrathon 6.0 — уақыт және VRAM графигі",
        jumpSecurity: "Web Security Headers Auditor — 0→100 гейджі",
        jumpTimeline: "Хронология: тәжірибе және білім",
        jumpBriefProjects: "Сәйкестік матрицасы мен жобалар (HR)",
        jumpBriefExperience: "Тәжірибе мен стек (HR)",
        jumpBriefEducation: "Білім мен сертификаттар (HR)",
        downloadCvRu: "CV PDF жүктеу (Русский, A4)",
        downloadCvEn: "CV PDF жүктеу (English, A4)",
        printPdf: "1 беттік A4 PDF басып шығару (QR-мен)",
        copyBriefLink: "HR режиміне тікелей сілтемені көшіру",
        openTelegram: "Telegram ашу (@yobxes)",
        sendEmail: "Поштаға жазу (tamerlanrakhim135@gmail.com)",
        copyEmail: "Email көшіру",
        openGithub: "GitHub ашу (github.com/Aspart7)",
      },
      closeHint: "ESC",
    },
    footer: "Темірлан Рахым · Next.js 15, TypeScript, Tailwind CSS · 2026",
  },

  zh: {
    nav: {
      projects: "项目",
      experience: "经历",
      contacts: "联系",
      funnellens: "自检封面",
      activity: "GitHub 动态",
      domPipeline: "定位机制",
      decentrathon: "Decentrathon",
      security: "安全仪表",
      timeline: "经历",
      briefKeyProjects: "核心项目",
      briefExperience: "实践经历",
      briefSkills: "技能矩阵",
      briefEducation: "教育背景",
      cmdHint: "搜索",
      reduceMotion: "减弱动画",
      reduceMotionActive: "动画已减弱",
      langSwitcherLabel: "选择网站语言",
      manualCopyLabel: "请手动复制",
      manualCopyCloseLabel: "关闭复制窗口",
    },
    modeSwitch: {
      ariaLabel: "切换浏览模式",
      portfolioLabel: "作品集",
      portfolioShort: "作品集",
      briefLabel: "招聘简报",
      briefShort: "HR",
    },
    hero: {
      eyebrow: "AI 产品与安全方向 · AITU 大三 · 阿斯塔纳",
      name: "Temirlan Rakhym（铁木尔兰）",
      intro:
        "我开发 Web 应用与发布前一体化站点审计器：集真实 Chromium 1280×800、OWASP 安全评级与 E2E 表单校验于一体。",
      introMobile:
        "开发 Web 工具与一体化站点审计器：Chromium 1280×800、OWASP 与 E2E 表单校验。",
      ctaPrimary: "打开实时三合一审计器",
      ctaTelegram: "Telegram 联系我",
      ctaBrief: "招聘简报",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "已复制邮箱",
      copiedTelegram: "已复制 @yobxes",
      location: "阿斯塔纳 · 远程",
      layerScreen: "第 01 层 · Live Chromium 1280×800",
      layerDom: "第 02 层 · OWASP Grade C → A+",
      layerNote: "第 03 层 · UX 图钉与 E2E 0 → 1",
      pinCtaHint: "点击图钉查看实时审计证据 →",
    },
    activity: {
      eyebrow: "真实提交 · GitHub REST API (ISR 3600s)",
      title: "近期工程动态",
      subtitle: "直接拉取 4 个公开仓库的真实 Commit 与 PR，绝无伪造数据。",
      liveBadge: "GitHub API · 实时",
      fallbackBadge: "GitHub 可信快照",
      clockLabel: "阿斯塔纳 (UTC+5)",
      telegramStatus: "Telegram @yobxes 在线回复",
      viewCommit: "提交",
    },
    preReleaseDemo: {
      projectName: "Pre-Release Site Auditor · 三合一工作台",
      browserUrl: "pre-release-auditor.vercel.app/?url=https%3A%2F%2Fwww.phishingbox.com&lang=zh",
      layerScreen: "第 01 层 · Chromium 1280×800",
      layerDom: "第 02 层 · OWASP C → A+",
      layerNote: "第 03 层 · 60 → 100",
      pinQuestion: "Grade C (60) → A+ (100)?",
      beforeBadge: "实时扫描 · Grade C",
      afterBadge: "实时扫描 · Grade A+",
      beforeStateLabel: "加固前 (C · 60)",
      afterStateLabel: "加固后 (A+ · 100)",
      uiShownLabel: "工作台：1280×800 + OWASP + UX",
      runSourceNote: "来自 pre-release-auditor.vercel.app 的真实生产捕获",
      standUiCaption: "",
      headlineBefore: "OWASP 60/100 · UX 92/100",
      headlineAfter: "OWASP 100/100 · UX 100/100",
      subtitleBefore:
        "phishingbox.com 缺失 3 项安全头；拖动滑块对比 Grade A+。",
      subtitleAfter:
        "temirlan-about.vercel.app 取得 100/100 Grade A+ 与 100/100 UX。",
      traceSequence: "URL → Headless Chromium (1280×800) → OWASP + UX + E2E",
      idleHint: "切换「Grade C / A+」或拖动滑块实时对比 1280×800 审计截图。",
      toggleToAfterLabel: "对比 Grade A+",
      toggleToBeforeLabel: "切回 Grade C",
      compactBeforeLabel: "C · 60",
      compactAfterLabel: "A+ · 100",
      storageCounterLabel: "OWASP Score:",
      openFullReportLabel: "运行实时网址审计",
      tabSecurityLabel: "E2E 0 → 1：API 与 minimist",
      tabParamsLabel: "E2E 0 → 1：Cookie、CSP 与 nosniff",
      detailsToggleLabel: "一体化审计器如何工作",
      howItWorksLabel: "下方在线测任意网址 ↓",
      repoLabel: "GitHub 源码 ↗",
      mobileBannerText: "Live Chromium + OWASP",
      mobileFormTitle: "Pre-Release Studio（三合一：UX · OWASP · E2E）",
      caseChain: {
        task: "目标：将实时 Chromium UX 图钉、OWASP 响应头评级与表单 E2E 验证整合进同一审计平台。",
        action: "方案：构建防 SSRF 的 Chromium (1280×800) 代理、OWASP 原始响应头检查及 0 → 1 表单失真实验台。",
        check: "验证：通过 Vitest 单元测试、真实网站实时扫描及 0 → 1 / HTTP 503 场景测试。",
        code: "代码仓库：Aspart7/pre-release-auditor",
      },
    },
    funnelDemo: {
      eyebrow: "公开演示 · 无需登录或调用 Gemini",
      title: "图钉如何精准落到指定元素上",
      leadSentence:
        "直接在页面截图上标出阻碍访客完成表单提交的问题点。",
      zeroAuthTag: "公开演示 · 1280×800",
      modeOriginal: "原始页面",
      modeFixed: "修复对比",
      pinQuestion: "为什么这里要填电话？",
      ruleBadge: "friction.fields · -8 分",
      explanationTitle: "访客为什么会流失",
      explanationBody: "访客甚至还没体验到产品本身，就被强制要求留下电话号码。",
      showFixBtn: "查看修复方案",
      showOriginalBtn: "恢复原始页面",
      wipeSliderLabel: "对比前后页面擦除滑块位置",
      originalBadge: "原始",
      fixedBadge: "已修复",
      phoneLabel: "Work phone *",
      phoneValue: "+1 (555) 014-2200",
      emailLabel: "Work email",
      emailValue: "finance@company.com",
      emailHelper: "无需强制销售回电",
      ctaBefore: "Continue",
      ctaAfter: "Open sample approval flow",
      openFullReport: "完整报告",
      openLiveApp: "访问 FunnelLens",
      githubRepo: "GitHub",
      howPinLandsLink: "试试拉宽窄打断图钉 ↓",
      idleHint: "点击 Work phone * 旁的琥珀色图钉，查看原因证据和「修改前后」对比。",
      technicalDetailsToggle: "技术细节",
      beforeStateLabel: "修改前（高亮电话栏）",
      afterStateLabel: "修改后（免销售回电）",
      afterResultSummary: "改为工作邮箱且免电话拦截，访客可直接进入审批流演示。",
      pinStepsHeading: "图钉如何精准落到指定元素上",
      pinStepsSubheading:
        "交互挑战「试着弄歪图钉」+ 同步 capture.ts → rubric.ts → PinCanvas.tsx 数据流",
      breakPinTitle: "试着弄歪图钉：容器宽度",
      breakPinHint: "拖动宽度 1280px → 390px，基于百分比坐标的图钉始终紧贴 Work phone *。",
      widthSliderLabel: "LedgerLane 画布宽度",
      pinLockedBadge: "图钉已锁定至 #ll-phone-field",
      pinSteps: [
        {
          id: "element",
          stepNumber: "01",
          label: "元素",
          title: "1. 元素 — 读取真实 DOM 边界",
          description:
            "无头浏览器（capture.ts）采集可见表单节点的 getBoundingClientRect()，锁定 ll-phone-field。",
          codeRef: "capture.ts · el.getBoundingClientRect()",
          calloutTitle: "捕获节点",
          calloutValue: "ll-phone-field · 358×48 px（1280×800）",
        },
        {
          id: "coords",
          stepNumber: "02",
          label: "坐标",
          title: "2. 坐标 — 换算为视口百分比",
          description:
            "换算为 xPct / yPct / wPct / hPct；服务端 normalizeAndScoreAudit（rubric.ts）严格校验 elementId。",
          codeRef: "rubric.ts · normalizeAndScoreAudit()",
          calloutTitle: "归一化占比",
          calloutValue: "xPct: 6.25% · yPct: 45.5% · wPct: 28% · hPct: 6%",
        },
        {
          id: "pin",
          stepNumber: "03",
          label: "图钉",
          title: "3. 图钉 — 在 aspect-[16/10] 内定位",
          description:
            "PinCanvas.tsx 以百分比偏移定位图钉，使 390px 手机端与 1440px 桌面端都精确贴合。",
          codeRef: "PinCanvas.tsx · pinX = xPct + min(wPct*0.25, 6)",
          calloutTitle: "标记位置",
          calloutValue: "left: 12.25% · top: 45.5%",
        },
      ],
      caseChain: {
        task: "目标：将体验评审标注稳定锚定到真实 DOM 元素上，防止屏幕宽度变化时发生偏移。",
        action: "方案：通过 capture.ts 采集元素边界、rubric.ts 换算为视口百分比，并在 PinCanvas 中渲染图钉。",
        check: "验证：在 LedgerLane 公开演示中通过了从 1280px 拖拽收缩至 390px 的定位测试。",
        code: "代码仓库：Aspart7/funnellens 与 DomPipelineWorkbench.tsx",
      },
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel 挑战赛 · Astana Hub · 2026年10月",
      title: "Qwen2 QLoRA 微调加速与显存优化",
      period: "2026年10月",
      teamBadge: "Team Toak 整体成果（精度保持不变）",
      experimentTitle: "团队实验对比",
      experimentBody:
        "在单张 Kaggle T4 GPU 上优化 Qwen2 的 QLoRA 微调流水线，并将各轮迭代与未优化基线 (100%) 逐项对比。",
      baselineTitle: "运行时长与峰值显存对比",
      baselineNote: "对比基线 (100%)：未做 Kernel 优化前的 Kaggle T4 初始 Qwen2 QLoRA 运行",
      speedValue: "1.72×",
      speedLabel: "运行加速",
      speedBaseline: "基线 (100% 时长)",
      speedAfter: "58% 时长 (1/1.72) · 提速 1.72×",
      vramValue: "13.7×",
      vramLabel: "显存降低",
      vramBaseline: "基线 (100% 显存)",
      vramAfter: "7.3% (1/13.7) · 约 1 GB 峰值",
      allHeadline: "提速 1.72× · 显存降低 13.7×",
      allDetail: "在精度不变前提下缩短训练用时，并将峰值显存压缩至约 1 GB。",
      speedHeadline: "提速 1.72×",
      speedDetail: "Kaggle T4 单卡运行时长降至初始基线的 58.1% (1/1.72)。",
      vramHeadline: "显存降低 13.7×",
      vramDetail: "峰值显存占用压缩至约 1 GB — 基线的 7.3% (1/13.7)。",
      metricTabs: {
        all: "全部指标",
        speed: "运行时长",
        vram: "峰值显存 (VRAM)",
      },
      myRoleTitle: "我在 Toak 团队中的个人贡献",
      myRoleBody:
        "参与编写 fused Triton GPU 算子 (@triton.jit：RMSNorm、RoPE、LoRA dropout、gated activation、NF4 解量化与分块 head loss) 并在 Kaggle T4 上完成耗时与峰值显存评测 (90.6s → 52.8s，14,345 → 1,045 MiB，10/10 规则通过)。",
      metricMeaningTitle: "工程落地意义",
      metricMeaningBody:
        "使 Qwen2 微调稳妥落在约 1 GB 峰值显存（验证损 2.04966 → 2.04963）并让每轮实验节奏加快 1.72 倍。",
      teamResultShort: "Team Toak：90.6s → 52.8s (1.72×) · 14,345 → 1,045 MiB (13.7×)",
      myContributionShort: "个人贡献：Triton GPU 算子 (@triton.jit) 与 T4 评测",
      stack: ["Python", "Triton", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
      caseChain: {
        task: "目标：在不损失精度的前提下缩短训练耗时，并将 Qwen2 QLoRA 微调放入单张 Kaggle T4 显存内。",
        action: "方案：在 Team Toak 负责配置可复现 QLoRA 运行脚本并持续采集单轮耗时与峰值 VRAM。",
        check: "验证：记录优化前后对比基线，实现 1.72× 提速与 13.7× 显存降幅（峰值约 1 GB）。",
        code: "下方对比图表与 Aspart7/temirlan-about (DecentrathonChart.tsx)",
      },
    },
    securityAuditor: {
      eyebrow: "真实报告检查器 · 零依赖 Python CLI",
      title: "Web Security Headers Auditor",
      summary:
        "点击 /vulnerable 报告中的问题行，或切换到 /hardened 一键划掉高危项并将安全仪表盘推升至 100/100 A+（4/4 unittest 通过）。",
      repoLabel: "GitHub 源码与报告示例",
      tabVulnerable: "/vulnerable",
      tabHardened: "/hardened",
      scoreVulnerable: "Score: 0 / 100 · Grade F · Apache/2.4.49",
      scoreHardened: "Score: 100 / 100 · Grade A+ · 安全头已加固",
      vulnerableCaption: "当前目标：/vulnerable (vulnerable_report.json)",
      hardenedCaption: "当前目标：/hardened (hardened_report.html)",
      selectRowHint: "点击任意扫描行查看 OWASP 风险说明与配置建议",
      evidenceLabel: "响应实测证据",
      remediationLabel: "修复建议",
      owaspLabel: "OWASP 分类",
      fixHeaderLabel: "推荐配置响应头",
      vulnerableFindings: VULNERABLE_FINDINGS_EN,
      hardenedChecks: HARDENED_CHECKS_EN,
    },
    timelineSection: {
      eyebrow: "时间线 2023 — 2027",
      title: "实践经历与教育背景",
      items: [
        {
          period: "2026暑期",
          kind: "experience",
          kindLabel: "实习",
          title: "IT 支持与 AI 项目实习生",
          org: "College of Management LLP，阿斯塔纳",
          summary:
            "维护 AI 实验室 10+ 台 Windows 工作站与企业 LLM 账号，整理成绩数据表并协助编写课程大纲。",
        },
        {
          period: "2026",
          kind: "project",
          kindLabel: "项目",
          title: "Telegram Audit Archiver",
          org: "Docker · Python · Telethon · SQLite",
          summary:
            "容器化群组消息审计服务：线程安全 SQLite、TTL 自动清理、HTML 转义、env 密钥配置与非 root Dockerfile（4 项单元测试）。",
          repoUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          repoLabel: "代码仓库",
        },
        {
          period: "2024 — 2027年6月",
          kind: "education",
          kindLabel: "大学",
          title: "Astana IT University (AITU)",
          org: "网络安全理学学士（全英文），大三",
          summary: "聚焦网络与 Web 安全、系统分析与应用型 AI 工具。",
        },
        {
          period: "2023 — 2024",
          kind: "education",
          kindLabel: "转入 IT",
          title: "Astana International University (AIU) × 对外经济贸易大学 (UIBE)",
          org: "国际贸易（双学位一年级）",
          summary: "转入 AITU 之前修读英文与基础中文课程。",
        },
        {
          period: "2023届",
          kind: "education",
          kindLabel: "高中",
          title: "阿斯塔纳 BIL 理科英才中学",
          org: "高中毕业（数理方向）",
          summary: "数理竞赛基础与全英文教学。",
        },
      ],
      certsTitle: "可核验证书",
      verifyLabel: "核验",
      certs: SHARED_CERTS,
    },
    goalsAndAbout: {
      goalsTitle: "工程重心与成长方向",
      whyTeamPrefix: "已在作品集与项目中真实交付",
      whyTeamMorphList: ["4 套完整语言 (RU / EN / KK / ZH)"],
      whyTeamSuffix:
        "并配合 Intl.Segmenter 断字保护与移动端零破版。我希望作为 AI Product Engineer 在导师评审中持续交付真实产品。",
      goals: [
        "基于 Next.js、TypeScript 与 Playwright 端到端交付；本地测试覆盖 Firebase 与 Stripe 模块",
        "保障多语言界面在桌面端与移动端清晰不破版",
        "以清晰分支、小步 PR 和自动化检查稳步推进",
      ],
      languagesTitle: "语言",
      languages: [
        { name: "俄语", level: "母语 (C2)" },
        { name: "哈萨克语", level: "流利 (C1)" },
        { name: "英语", level: "中高级 (B2)" },
        { name: "中文", level: "基础 (AIU / UIBE)" },
      ],
      livingDetailLabel: "技术之外",
      livingDetailText: "AITU 校篮球队与掰手腕校队成员，习惯长期规律训练与团队配合。",
      contactTitle: "联系我",
      contactSub: "Telegram @yobxes 或邮件通常都能最快回复。",
    },
    brief: {
      statusBadge: "可投递实习及初级岗位 (AI / Frontend / AppSec)",
      name: "Temirlan Rakhym（铁木尔兰）",
      roleTitle: "AITU 网络安全大三学生（英文授课）· AI Product & Web",
      location: "阿斯塔纳 · 远程 / 灵活 20–30 小时/周",
      intro:
        "开发实用的 Web 应用与 AI 工具，帮助团队在上线前快速发现体验、表单与安全隐患。支持远程或每周 20–30 小时灵活出勤（兼顾学业），通过小步 PR 稳健交付。",
      downloadCvBtn: "下载简历",
      cvLangLabel: "PDF:",
      cvPdfNote: "RU/EN 版 PDF 简历；点击打印可输出带二维码的 1 页 A4 网页版。",
      printPdfBtn: "打印 / 1 页 A4 PDF",
      contactBtn: "联系我",
      projectsBtn: "打开作品集",
      copyLinkBtn: "分享直达链接",
      copiedLink: "已复制 ?view=brief&lang=zh",
      copiedEmailBtn: "复制邮箱",
      portfolioSwitchBtn: "打开作品集模式",
      qrCaption: "扫码打开作品集",
      topFacts: [
        {
          label: "三合一在线审计工具",
          value: "5 秒检测任意网站：1280×800 首屏标注、OWASP A+ 与表单检测",
          href: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=en`,
        },
        {
          label: "Decentrathon 6.0 黑客松",
          value: "模型训练提速 1.72×，显存占用降低 13.7×（~1 GB）",
          href: "#decentrathon",
        },
        {
          label: "4 套语言、测试与 Git PR",
          value: "已交付 RU/EN/KK/ZH 界面、Playwright E2E 与规范 PR 记录",
          href: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr",
        },
      ],
      kpiStrip: [
        "Pre-Release Auditor 三合一：26 项测试 · OWASP Grade A+",
        "Decentrathon 6.0 (Team Toak)：提速 1.72× · 显存降 13.7×",
        "4 套已上线语言 (RU/EN/KK/ZH)",
        "6 份可核验证书",
      ],
      fitMatrixTitle: "岗位匹配矩阵（要求 → 真实证明）",
      fitMatrixRows: [
        {
          requirement: "Next.js 与 Vercel 生产环境交付",
          proofLabel: "Pre-Release Site Auditor (3-in-1)",
          proofHref: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=en`,
          note: "免登录统一在线工作台；26 项测试覆盖；本地验证过 Firebase Auth 与 Stripe",
        },
        {
          requirement: "多语言本地化 UI（4 套已交付语言）",
          proofLabel: "RU / EN / KK / ZH + Intl.Segmenter",
          proofHref: "/?lang=zh",
          note: "作品集全量适配 4 套语言，在 360–430px 屏幕零溢出",
        },
        {
          requirement: "Git 规范：分支、PR 与代码评审",
          proofLabel: "GitHub PR #1–#7 记录",
          proofHref: "https://github.com/Aspart7/temirlan-about/pulls?q=is%3Apr",
          note: "清晰独立分支、Conventional Commits 与预览部署",
        },
        {
          requirement: "AI 工程协作流 (Claude Code / Gemini)",
          proofLabel: "Claude API 与 Claude Code 证书",
          proofHref: "https://academy.claude.com/verify/2f8a615116ee39c63bb5ec7b3238f6ad",
          note: "DOM 坐标归一化与严格 Schema 评分",
        },
        {
          requirement: "测试严谨性与安全细节意识",
          proofLabel: "Playwright E2E + OWASP Grade A+",
          proofHref: PRE_RELEASE_REPO_URL,
          note: "DOM 边界校验、A4 打印测试与 OWASP 响应头审计",
        },
      ],
      sectionTitles: {
        featuredProject: "主打项目（三合一）",
        moreProjects: "其他项目",
        keyProjects: "核心项目",
        experience: "实习与工程实践",
        skills: "实践技术栈",
        education: "教育背景",
        languages: "语言",
        certificates: "可核验证书",
        contact: "直接联系",
        detailsOpen: "技术细节",
        detailsClose: "收起",
        provenLabel: "实践来源：",
      },
      keyProjects: [
        {
          id: "pre-release-auditor",
          title: "Pre-Release Site Auditor — 一体化三合一网站审计器",
          period: "2026 · Next.js 15 / TypeScript / Playwright / OWASP",
          badge: "3-in-1 · Live (OWASP A+)",
          modules: [
            "01 · 1280×800 首屏与图钉",
            "02 · OWASP 安全评级 (A+..F)",
            "03 · E2E 表单与 API 实验室",
          ],
          oneLineContribution:
            "将此前三个独立工具（FunnelLens UX 诊断、OWASP 安全扫描与 E2E 表单校验）整合为单一在线平台。粘贴网址即可 5 秒生成真实首屏截图标注、安全评级与可直接复制的修复配置，覆盖 26 项自动化测试。",
          proofLabel: "打开在线审计器 ↗",
          proofUrl: `${LIVE_PRE_RELEASE_URL}/?url=${encodeURIComponent(PUBLIC_PORTFOLIO_ORIGIN)}&lang=en`,
          secondaryProofLabel: "查看源码 ↗",
          secondaryProofUrl: PRE_RELEASE_REPO_URL,
          details: [
            "技术架构：headless Chromium 1280×800 与 getBoundingClientRect() 归一化坐标（原 FunnelLens）、SSRF 防护 + OWASP 检测 (Set-Cookie、CSP、HSTS、COOP) 及 Next.js/Nginx 修复片段、隔离 0 → 1 表单 E2E 验证，共 26 项 Vitest 单测。",
          ],
        },
        {
          id: "decentrathon",
          title: "Decentrathon 6.0 — AI Engineering (Team Toak)",
          period: "2026年10月 · Astana Hub",
          badge: "1.72× / 13.7× · 证书",
          oneLineContribution:
            "哈萨克斯坦规模最大的黑客松（10月30–31日）。在保持精度的同时将 Qwen2 训练提速 1.72 倍、显存峰值降低 13.7 倍（约 1 GB 替代 14.3 GB），让大模型能在常规 GPU 上训练。",
          proofLabel: "查看性能图表",
          proofUrl: "#decentrathon",
          secondaryProofLabel: "Kaggle Notebook ↗",
          secondaryProofUrl: DECENTRATHON_KAGGLE_URL,
          details: [
            "参赛证书 HCK-2026-Z63MNW94 · 参与编写 6 个 @triton.jit GPU 算子并完成 Kaggle T4 跑分剖析 (90.6s → 52.8s，1,045 MiB，10/10 校验通过)。",
          ],
        },
        {
          id: "telegram-archiver",
          title: "Telegram Audit Archiver",
          period: "2026 · Python / Docker / SQLite",
          badge: "后端 · 4 项测试",
          oneLineContribution:
            "面向团队群组的服务端机器人：自动记录消息编辑与删除历史，按计划自动清理过期记录 (TTL)，并运行在隔离的 Docker 容器中。",
          proofLabel: "GitHub ↗",
          proofUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          details: ["线程安全 SQLite、env 密钥注入、非 root Dockerfile、健康检查与 4 项单测。"],
        },
      ],
      experience: [
        {
          id: "college-intern",
          title: "IT 支持与 AI 项目实习生",
          org: "College of Management LLP，阿斯塔纳",
          period: "2026暑期",
          summary:
            "维护 AI 实验室 10+ 台 Windows 主机与企业级 LLM 账号，整理学生成绩数据表并协助老师自动化课程大纲流程。",
          details: ["Windows 运维、PowerShell 与表格/LLM 实用化落地。"],
        },
        {
          id: "open-source-practice",
          title: "全栈与 AI 开源工程实践",
          org: "GitHub @Aspart7 · 阿斯塔纳",
          period: "2025 — 2026",
          summary:
            "从原型到 Vercel 生产上线的完整闭环：四语界面、API 设计、Playwright/Vitest 自动化测试、OWASP A+ 安全加固及 PR 协作。",
          details: ["并在本地测试套件中验证过 Firebase Auth 与 Stripe 回调模块。"],
        },
      ],
      skillGroups: [
        {
          title: "Web 与前端界面",
          items: "Next.js 15, React, TypeScript, Tailwind CSS, HTML/CSS, 多语言 (RU/EN/KK/ZH)",
          provenIn: "Pre-Release Site Auditor (3-in-1), temirlan-about",
        },
        {
          title: "AI、测试与安全",
          items: "Claude Code, Claude API, MCP, Gemini API, Playwright E2E, Vitest, OWASP, Python, Docker, SQLite",
          provenIn: "Pre-Release Site Auditor, Telegram Archiver, 认证证书",
        },
        {
          title: "团队协作与 ML",
          items: "Git, GitHub PR / Code Review, Vercel, PyTorch, QLoRA (Kaggle T4 剖析)",
          provenIn: "Decentrathon 6.0 (Team Toak), 开源仓库",
        },
      ],
      readiness: {
        title: "个人简介、工作方式与源码",
        rows: [
          {
            label: "出勤与地点",
            value: "阿斯塔纳 (UTC+5) · 远程或灵活混合 · 每周 20–30 小时（兼顾大三学业）· 可立即入职。",
          },
          {
            label: "开发风格",
            value: "注重将想法快速落地成可演示可测试的网页产品。习惯小步 PR 与代码评审，可随时完成笔试。",
          },
          {
            label: "团队与校园之外",
            value: "支持 EN / RU / KK 面试 · AITU 校篮球队与掰手腕校队成员，习惯团队执行与纪律。",
          },
          {
            label: "电话与 Telegram",
            value: "+7 707 733 77 38 · Telegram @yobxes · tamerlanrakhim135@gmail.com",
          },
        ],
        reposTitle: "公开仓库：",
      },
      contactSub: "Telegram @yobxes、+7 707 733 77 38、邮箱与 GitHub。",
    },
    palette: {
      dialogLabel: "快速搜索项目、简历与语言",
      placeholder: "搜索项目、简历、联系方式或切换语言...",
      empty: "无匹配结果",
      groups: {
        mode: "模式",
        projects: "项目",
        resume: "简历与 CV",
        contacts: "联系方式",
        languages: "语言",
      },
      items: {
        switchPortfolio: "切换到「作品集」模式",
        switchBrief: "切换到「招聘简报」模式 (HR)",
        jumpFunnellens: "封面 — 发布前网站审计器（0 → 1 留资）",
        jumpActivity: "近期工程动态 (GitHub + 阿斯塔纳)",
        jumpDomPipeline: "试着弄歪图钉 (1280 → 390) 与数据流",
        openFullReport: "在 FunnelLens 打开 friction.fields 报告",
        jumpDecentrathon: "Decentrathon 6.0 — 加速与显存图表",
        jumpSecurity: "Web Security Headers Auditor — 0→100 仪表",
        jumpTimeline: "经历与教育时间线",
        jumpBriefProjects: "岗位匹配矩阵与项目（HR 模式）",
        jumpBriefExperience: "实践与技能（HR 模式）",
        jumpBriefEducation: "教育与证书（HR 模式）",
        downloadCvRu: "下载俄语简历 PDF (A4)",
        downloadCvEn: "下载英语简历 PDF (A4)",
        printPdf: "打印 / 1 页 A4 PDF（含二维码）",
        copyBriefLink: "分享招聘简报直达链接",
        openTelegram: "打开 Telegram (@yobxes)",
        sendEmail: "发送邮件 (tamerlanrakhim135@gmail.com)",
        copyEmail: "复制邮箱地址",
        openGithub: "打开 GitHub (github.com/Aspart7)",
      },
      closeHint: "ESC",
    },
    footer: "Temirlan Rakhym · Next.js 15, TypeScript, Tailwind CSS · 2026",
  },
};
