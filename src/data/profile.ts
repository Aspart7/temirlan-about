export type Locale = "ru" | "en" | "kk" | "zh";
export type ViewMode = "portfolio" | "brief";
export type CvLang = "ru" | "en";

export const LOCALES: { code: Locale; label: string; native: string }[] = [
  { code: "ru", label: "RU", native: "Русский" },
  { code: "en", label: "EN", native: "English" },
  { code: "kk", label: "KK", native: "Қазақша" },
  { code: "zh", label: "ZH", native: "中文" },
];

export const LIVE_FUNNELLENS_URL = "https://funnellens-pied.vercel.app";

export function buildDeepLinkReportUrl(locale: Locale): string {
  return `${LIVE_FUNNELLENS_URL}/audit/ledgerlane?lang=${locale}&issue=friction.fields`;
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

export interface BriefProjectItem {
  id: string;
  title: string;
  period: string;
  badge: string;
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
    funnellens: string;
    domPipeline: string;
    decentrathon: string;
    security: string;
    timeline: string;
    briefKeyProjects: string;
    briefExperience: string;
    briefSkills: string;
    briefEducation: string;
    cmdHint: string;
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
  funnelDemo: {
    eyebrow: string;
    title: string;
    zeroAuthTag: string;
    modeOriginal: string;
    modeFixed: string;
    pinQuestion: string;
    ruleBadge: string;
    explanationTitle: string;
    explanationBody: string;
    showFixBtn: string;
    showOriginalBtn: string;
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
    pinStepsHeading: string;
    pinStepsSubheading: string;
    pinSteps: PinStepItem[];
  };
  decentrathon: {
    eyebrow: string;
    title: string;
    period: string;
    teamBadge: string;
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
    stack: string[];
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
    whyTeam: string;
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
    portfolioSwitchBtn: string;
    sectionTitles: {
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
    contactSub: string;
  };
  palette: {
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
      funnellens: "Разрез FunnelLens",
      domPipeline: "Как работает пин",
      decentrathon: "Decentrathon",
      security: "Аудитор HTTP",
      timeline: "Опыт и учёба",
      briefKeyProjects: "Проекты",
      briefExperience: "Опыт",
      briefSkills: "Навыки",
      briefEducation: "Образование",
      cmdHint: "Поиск",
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
        "Делаю AI-инструменты для веба. Мой FunnelLens привязывает замечания к реальным элементам страницы и показывает, что поменять.",
      ctaPrimary: "Попробовать FunnelLens",
      ctaTelegram: "Написать в Telegram",
      ctaBrief: "Для рекрутера",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "Email tamerlanrakhim135@gmail.com скопирован",
      copiedTelegram: "Telegram @yobxes скопирован",
      location: "Астана · Удалённо",
      layerScreen: "Слой 01 · Захват LedgerLane (1280×800)",
      layerDom: "Слой 02 · Границы DOM-узла (ll-phone-field)",
      layerNote: "Слой 03 · Замечание и замена",
      pinCtaHint: "Нажмите на пин, чтобы открыть причину →",
    },
    funnelDemo: {
      eyebrow: "Интерактивный пример · без регистрации и вызова Gemini",
      title: "Как пин попадает на нужное место",
      zeroAuthTag: "1280×800 разрез интерфейса",
      modeOriginal: "Исходный экран",
      modeFixed: "Вариант исправления",
      pinQuestion: "Зачем здесь телефон?",
      ruleBadge: "friction.fields · -8 баллов",
      explanationTitle: "Почему здесь уходят посетители",
      explanationBody: "Человек ещё не видел продукт, а у него уже просят номер.",
      showFixBtn: "Показать исправление",
      showOriginalBtn: "Вернуть оригинал",
      originalBadge: "Исходный экран",
      fixedBadge: "Исправлено",
      phoneLabel: "Work phone *",
      phoneValue: "+1 (555) 014-2200",
      emailLabel: "Work email",
      emailValue: "finance@company.com",
      emailHelper: "Без обязательного звонка с продажами",
      ctaBefore: "Continue",
      ctaAfter: "Open sample approval flow",
      openFullReport: "Полный отчёт",
      openLiveApp: "Весь FunnelLens",
      githubRepo: "GitHub",
      howPinLandsLink: "Как пин попадает на поле ↓",
      pinStepsHeading: "Как пин попадает на нужное место",
      pinStepsSubheading:
        "Реальная механика FunnelLens: от DOM-узла Playwright (capture.ts) до серверной проверки и координат в PinCanvas.tsx",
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
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel Challenge · Astana Hub · Окт 2026",
      title: "Ускорение и память при дообучении Qwen2 QLoRA",
      period: "Окт 2026",
      teamBadge: "Результат команды Toak (точность модели сохранена)",
      baselineTitle: "Время прогона и пиковый VRAM против исходной базы",
      baselineNote: "База сравнения (100%): исходный прогон QLoRA Qwen2 на Kaggle T4 до оптимизаций",
      speedValue: "1,72×",
      speedLabel: "ускорение прогона",
      speedBaseline: "База (100% времени)",
      speedAfter: "58% времени · 1,72× быстрее",
      vramValue: "13,7×",
      vramLabel: "снижение пикового VRAM",
      vramBaseline: "База (100% памяти GPU)",
      vramAfter: "7,3% памяти (~1 ГБ вместо базовой)",
      allHeadline: "1,72× быстрее · 13,7× меньше VRAM",
      allDetail: "Сократили длительность обучения и снизили пик видеопамяти до ~1 ГБ без потери качества.",
      speedHeadline: "1,72× быстрее",
      speedDetail: "Время прогона снизилось до 58% от исходного запуска Qwen2 на одной GPU Kaggle T4.",
      vramHeadline: "13,7× меньше VRAM",
      vramDetail: "Пиковое потребление видеопамяти сокращено до ~1 ГБ (7,3% от базового прогона).",
      metricTabs: {
        all: "Обе метрики",
        speed: "Время прогона",
        vram: "Видеопамять (VRAM)",
      },
      myRoleTitle: "Мой личный вклад в команде Toak",
      myRoleBody:
        "Настраивал воспроизводимые прогоны QLoRA на ограниченной видеокарте Kaggle T4, сравнивал конфигурации между итерациями и профилировал время выполнения с пиковым расходом VRAM.",
      stack: ["Python", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
    },
    securityAuditor: {
      eyebrow: "Рабочий отчёт · Python CLI без внешних зависимостей",
      title: "Web Security Headers Auditor",
      summary:
        "Нажмите на любую строку реального JSON-отчёта со стенда /vulnerable или переключитесь на /hardened, чтобы увидеть причину и конкретный заголовок для исправления (4/4 unittest).",
      repoLabel: "Код и отчёты на GitHub",
      tabVulnerable: "/vulnerable",
      tabHardened: "/hardened",
      scoreVulnerable: "Score: 0 / 100 · Grade F · Apache/2.4.49",
      scoreHardened: "Score: 96 / 100 · Grade A+ · Заголовки настроены",
      vulnerableCaption: "Выбранный стенд: /vulnerable (vulnerable_report.json)",
      hardenedCaption: "Выбранный стенд: /hardened (hardened_report.html)",
      selectRowHint: "Выберите строку слева — справа раскроется правило OWASP и фикс",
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
      goalsTitle: "Что хочу развивать дальше",
      whyTeam:
        "Хочу расти в AI Product Engineer: доводить пользовательские функции от прототипа до продакшена на 20+ языков, проходить код-ревью и проверять каждый шаг в браузере.",
      goals: [
        "Выпускать фичи end-to-end на Next.js, TypeScript, Playwright, Firebase и Stripe",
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
      statusBadge: "Открыт к стажировке и Junior AI Product / Web / Security ролям",
      name: "Темирлан Рахым",
      roleTitle: "Студент 3 курса AITU (Кибербезопасность) · AI Product & Web Engineer",
      location: "Астана · Удалённо",
      intro:
        "Делаю AI-инструменты для веба, утилиты для аудита безопасности на Python и воспроизводимые ML-прогоны. Предпочитаю доказывать навыки работающими ссылками и чистым кодом.",
      downloadCvBtn: "Скачать CV",
      cvLangLabel: "Язык PDF:",
      cvPdfNote:
        "PDF-файлы — актуальное резюме от 28 ноября (IT & Security); полная веб-версия с FunnelLens доступна через «Распечатать / сохранить в PDF».",
      printPdfBtn: "Распечатать / сохранить в PDF",
      contactBtn: "Связаться",
      projectsBtn: "Посмотреть проекты",
      copyLinkBtn: "Скопировать ссылку",
      copiedLink: "Ссылка на режим «Для рекрутера» скопирована",
      portfolioSwitchBtn: "Открыть режим «Портфолио»",
      sectionTitles: {
        keyProjects: "Три ключевых проекта и личный вклад",
        experience: "Практический опыт и сервис аудита",
        skills: "Навыки, привязанные к задачам",
        education: "Образование",
        languages: "Языки",
        certificates: "Сертификаты (ссылки на проверку)",
        contact: "Прямые контакты",
        detailsOpen: "Технические подробности",
        detailsClose: "Скрыть подробности",
        provenLabel: "Где применено:",
      },
      keyProjects: [
        {
          id: "funnellens",
          title: "FunnelLens",
          period: "2026 · Next.js 15 / Gemini / Playwright",
          badge: "Демо + код",
          oneLineContribution:
            "Лично спроектировал и собрал веб-сервис CRO-аудита первого экрана с привязкой замечаний AI к реальным DOM-узлам и серверным скорингом.",
          proofLabel: "Открыть разбор friction.fields",
          proofUrl: buildDeepLinkReportUrl("ru"),
          secondaryProofLabel: "GitHub",
          secondaryProofUrl: "https://github.com/Aspart7/funnellens",
          details: [
            "Playwright (capture.ts) переводит getBoundingClientRect() в проценты xPct / yPct / wPct / hPct относительно кадра 1280×800.",
            "Серверная функция normalizeAndScoreAudit (rubric.ts) проверяет elementId и фиксирует веса 12 правил и 6 категорий.",
            "Интерактивный отчёт поддерживает ?lang=ru|en|kk|zh&issue=<id>, Google Auth (Firebase) и Stripe Test Checkout.",
          ],
        },
        {
          id: "decentrathon",
          title: "Decentrathon 6.0 — Soup Kernel Challenge (Team Toak)",
          period: "Окт 2026 · Astana Hub",
          badge: "1,72× быстрее · 13,7× меньше VRAM",
          oneLineContribution:
            "Личный вклад: настраивал воспроизводимые прогоны QLoRA на Kaggle T4 и профилировал время выполнения и пиковый VRAM между итерациями.",
          teamContext: "Результат команды Toak: ускорение в 1,72× и ~1 ГБ VRAM (в 13,7× ниже базового) при сохранении точности.",
          proofLabel: "График сравнения в портфолио",
          proofUrl: "#decentrathon",
          details: [
            "Сравнивал время прогона и пиковую память GPU на ограниченной видеокарте Kaggle T4 после каждой итерации оптимизаций.",
            "Контролировал воспроизводимость окружения Python / PyTorch / QLoRA для модели Qwen2.",
          ],
        },
        {
          id: "security-auditor",
          title: "Web Security Headers Auditor",
          period: "2026 · Python CLI",
          badge: "Код + стенд 4/4 tests",
          oneLineContribution:
            "Лично написал Python CLI без внешних зависимостей для проверки HTTP-заголовков, флагов cookie, CORS-отражения и TLS.",
          proofLabel: "Код и отчёты на GitHub",
          proofUrl: "https://github.com/Aspart7/web-security-auditor",
          details: [
            "Локальный тестовый стенд показывает падение с 96/100 (Grade A+ на /hardened) до 0/100 (Grade F на /vulnerable) с CORS-POLICY и HDR-CSP.",
            "Покрыто 4 unittest-проверками с экспортом в JSON и HTML и поддержкой инспекции через Burp Suite.",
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
            "Настраивал и поддерживал 10+ рабочих станций Windows и корпоративные аккаунты LLM в специализированном AI-кабинете.",
          details: [
            "Вел учёт и структурировал таблицы успеваемости студентов и помогал готовить учебные силлабусы с использованием LLM.",
          ],
        },
        {
          id: "telegram-archiver",
          title: "Telegram Audit Archiver",
          org: "Собственный проект · Docker / Python / SQLite",
          period: "2026",
          summary:
            "Создал Docker-сервис на Telethon для аудита правок и удалений в модерируемых чатах с хранением в потокобезопасном SQLite.",
          proofLabel: "GitHub",
          proofUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          details: [
            "Реализовал автоочистку записей по TTL, экранирование HTML, чтение секретов только из env, healthcheck и non-root Dockerfile (4 unittest).",
          ],
        },
      ],
      skillGroups: [
        {
          title: "Веб и AI-продукты",
          items: "Next.js 15, React, TypeScript, Tailwind CSS, Playwright, Gemini API, Stripe Test Mode, Firebase",
          provenIn: "FunnelLens и интерактивное портфолио (RU/EN/KK/ZH)",
        },
        {
          title: "Python и бэкенд-утилиты",
          items: "Python 3, SQL (SQLite), Docker, Telethon, unittest, REST/JSON, CLI без зависимостей",
          provenIn: "Web Security Headers Auditor, Telegram Audit Archiver",
        },
        {
          title: "Безопасность и эксплуатация",
          items: "HTTP/HTTPS, OWASP Headers, CORS, TLS, Burp Suite, Wireshark, Nmap, Windows/PowerShell, Linux CLI",
          provenIn: "AITU Кибербезопасность, стажировка в ТОО «Колледж управления»",
        },
        {
          title: "ML-бенчмаркинг",
          items: "PyTorch, QLoRA, Qwen2, профилирование runtime и VRAM на Kaggle T4",
          provenIn: "Decentrathon 6.0 (Team Toak)",
        },
      ],
      contactSub: "Telegram @yobxes, почта и GitHub открываются напрямую.",
    },
    palette: {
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
        jumpFunnellens: "FunnelLens — обложка «Разрез интерфейса»",
        jumpDomPipeline: "Как пин попадает на поле (Элемент → Координаты → Пин)",
        openFullReport: "Открыть отчёт friction.fields в FunnelLens",
        jumpDecentrathon: "Decentrathon 6.0 — сравнение runtime и VRAM",
        jumpSecurity: "Web Security Headers Auditor — рабочий отчёт",
        jumpTimeline: "Хронология: опыт, проекты и образование",
        jumpBriefProjects: "Ключевые проекты и вклад (режим HR)",
        jumpBriefExperience: "Практический опыт и навыки (режим HR)",
        jumpBriefEducation: "Образование и сертификаты (режим HR)",
        downloadCvRu: "Скачать CV в PDF (Русский, 28 нояб)",
        downloadCvEn: "Скачать CV в PDF (English, Nov 28)",
        printPdf: "Распечатать / сохранить полную веб-версию в PDF",
        copyBriefLink: "Скопировать прямую ссылку на режим HR",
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
      funnellens: "Interface Slice",
      domPipeline: "Pin Pipeline",
      decentrathon: "Decentrathon",
      security: "Security Report",
      timeline: "Timeline",
      briefKeyProjects: "Projects",
      briefExperience: "Experience",
      briefSkills: "Skills",
      briefEducation: "Education",
      cmdHint: "Search",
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
        "I build AI tools for the web. My FunnelLens anchors critiques to real DOM elements on the page and shows exact fixes.",
      ctaPrimary: "Try FunnelLens",
      ctaTelegram: "Message on Telegram",
      ctaBrief: "For Recruiter",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "Copied tamerlanrakhim135@gmail.com",
      copiedTelegram: "Copied Telegram @yobxes",
      location: "Astana · Remote",
      layerScreen: "Layer 01 · LedgerLane Capture (1280×800)",
      layerDom: "Layer 02 · Translucent DOM Plane (ll-phone-field)",
      layerNote: "Layer 03 · Floating Finding & Fix",
      pinCtaHint: "Click the pin to inspect why →",
    },
    funnelDemo: {
      eyebrow: "Interactive Sample · no login or Gemini call required",
      title: "How a pin lands on the exact element",
      zeroAuthTag: "1280×800 interface slice",
      modeOriginal: "Original screen",
      modeFixed: "Suggested fix",
      pinQuestion: "Why ask for phone here?",
      ruleBadge: "friction.fields · -8 pts",
      explanationTitle: "Why visitors hesitate here",
      explanationBody: "Visitors have not even seen the product yet, and the form already demands a phone number.",
      showFixBtn: "Show fix",
      showOriginalBtn: "Back to original",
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
      howPinLandsLink: "See DOM coordinate mapping ↓",
      pinStepsHeading: "How a pin lands on the exact element",
      pinStepsSubheading:
        "Real FunnelLens pipeline: from Playwright DOM bounds (capture.ts) through server normalization to PinCanvas.tsx",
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
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel Challenge · Astana Hub · Oct 2026",
      title: "Qwen2 QLoRA Runtime & Memory Optimization",
      period: "Oct 2026",
      teamBadge: "Team Toak result (accuracy preserved)",
      baselineTitle: "Runtime and peak VRAM vs baseline",
      baselineNote: "Baseline (100%): unoptimized Qwen2 QLoRA run on Kaggle T4 GPU",
      speedValue: "1.72×",
      speedLabel: "faster runs",
      speedBaseline: "Baseline (100% duration)",
      speedAfter: "58% duration · 1.72× speedup",
      vramValue: "13.7×",
      vramLabel: "lower peak VRAM",
      vramBaseline: "Baseline (100% GPU VRAM)",
      vramAfter: "7.3% memory (~1 GB footprint)",
      allHeadline: "1.72× faster · 13.7× less VRAM",
      allDetail: "Cut wall-clock runtime and reduced peak VRAM down to ~1 GB with preserved accuracy.",
      speedHeadline: "1.72× faster",
      speedDetail: "Training run duration dropped to 58% of the initial Kaggle T4 Qwen2 baseline.",
      vramHeadline: "13.7× lower VRAM",
      vramDetail: "Peak GPU memory dropped to ~1 GB (~7.3% of baseline footprint).",
      metricTabs: {
        all: "Both metrics",
        speed: "Run duration",
        vram: "Peak VRAM",
      },
      myRoleTitle: "My direct contribution in Team Toak",
      myRoleBody:
        "Configured repeatable QLoRA runs on Kaggle T4 GPUs, compared iterations side by side, and profiled runtime and peak VRAM.",
      stack: ["Python", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
    },
    securityAuditor: {
      eyebrow: "Working Report · Zero-dependency Python CLI",
      title: "Web Security Headers Auditor",
      summary:
        "Select any finding from the /vulnerable JSON report or toggle to /hardened to inspect exact server evidence and remediation headers (4/4 unittest).",
      repoLabel: "Source & sample reports",
      tabVulnerable: "/vulnerable",
      tabHardened: "/hardened",
      scoreVulnerable: "Score: 0 / 100 · Grade F · Apache/2.4.49",
      scoreHardened: "Score: 96 / 100 · Grade A+ · Hardened verified",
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
      goalsTitle: "What I aim to ship next",
      whyTeam:
        "I want to grow into an AI Product Engineer — taking features from prototype to production across 20+ languages, learning through code review, and verifying UX in real browsers.",
      goals: [
        "Ship end-to-end features using Next.js, TypeScript, Playwright, Firebase & Stripe",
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
      statusBadge: "Open to internships & junior AI Product / Web / Security roles",
      name: "Temirlan Rakhym",
      roleTitle: "3rd-Year Cybersecurity Student at AITU · AI Product & Web Engineer",
      location: "Astana · Remote",
      intro:
        "I build AI tools for the web, Python security utilities, and reproducible ML benchmarks. I back every claim with live demos, code, and verifiable results.",
      downloadCvBtn: "Download CV",
      cvLangLabel: "PDF language:",
      cvPdfNote:
        "PDF downloads serve the Nov 28 IT & Security resume; use “Print / Save PDF” for the full web version including FunnelLens.",
      printPdfBtn: "Print / Save PDF",
      contactBtn: "Contact",
      projectsBtn: "View projects",
      copyLinkBtn: "Copy link",
      copiedLink: "Copied Recruiter Brief link",
      portfolioSwitchBtn: "Open Portfolio view",
      sectionTitles: {
        keyProjects: "Three Key Projects & My Contribution",
        experience: "Practical Experience & Audit Tooling",
        skills: "Skills Tied to Real Work",
        education: "Education",
        languages: "Languages",
        certificates: "Certificates (verifiable links)",
        contact: "Direct Contacts",
        detailsOpen: "Technical details",
        detailsClose: "Hide details",
        provenLabel: "Applied in:",
      },
      keyProjects: [
        {
          id: "funnellens",
          title: "FunnelLens",
          period: "2026 · Next.js 15 / Gemini / Playwright",
          badge: "Live demo + repo",
          oneLineContribution:
            "Designed and built the first-screen CRO auditing web app linking Gemini critique to DOM node coordinates with deterministic server scoring.",
          proofLabel: "Open friction.fields report",
          proofUrl: buildDeepLinkReportUrl("en"),
          secondaryProofLabel: "GitHub",
          secondaryProofUrl: "https://github.com/Aspart7/funnellens",
          details: [
            "Playwright (capture.ts) converts getBoundingClientRect() into percentage coordinates relative to 1280×800 captures.",
            "normalizeAndScoreAudit (rubric.ts) validates every elementId and enforces 12 rules across 6 weighted categories.",
            "Supports ?lang=ru|en|kk|zh&issue=<id> deep links, Firebase Auth, and Stripe Test Checkout.",
          ],
        },
        {
          id: "decentrathon",
          title: "Decentrathon 6.0 — Soup Kernel Challenge (Team Toak)",
          period: "Oct 2026 · Astana Hub",
          badge: "1.72× faster · 13.7× less VRAM",
          oneLineContribution:
            "My contribution: configured repeatable QLoRA runs on Kaggle T4 GPUs and profiled runtime and peak VRAM across optimization iterations.",
          teamContext: "Team Toak result: 1.72× speedup and 13.7× lower GPU memory (~1 GB peak VRAM) with accuracy preserved.",
          proofLabel: "See comparison chart",
          proofUrl: "#decentrathon",
          details: [
            "Tracked wall-clock runtime and peak GPU VRAM between candidate configurations on constrained T4 hardware.",
            "Kept Qwen2 evaluation runs reproducible across team iterations.",
          ],
        },
        {
          id: "security-auditor",
          title: "Web Security Headers Auditor",
          period: "2026 · Python CLI",
          badge: "Repo + 4/4 tests",
          oneLineContribution:
            "Built a zero-dependency Python CLI auditing OWASP security headers, cookie attributes, CORS reflection, and TLS setup.",
          proofLabel: "Source & sample reports",
          proofUrl: "https://github.com/Aspart7/web-security-auditor",
          details: [
            "Includes built-in /vulnerable (0/100 Grade F) and /hardened (96/100 Grade A+) HTTP test targets.",
            "Verified with 4 unit tests, HTML/JSON report export, and Burp Suite workflow notes.",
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
            "Configured and maintained 10+ Windows workstations and corporate LLM workspace accounts inside an on-site AI lab.",
          details: [
            "Organized and analyzed student grade spreadsheets and assisted instructors with course syllabi.",
          ],
        },
        {
          id: "telegram-archiver",
          title: "Telegram Audit Archiver",
          org: "Personal project · Docker / Python / SQLite",
          period: "2026",
          summary:
            "Built a Dockerized Python/Telethon service that archives moderated chat messages and logs edits and deletions into thread-safe SQLite.",
          proofLabel: "GitHub",
          proofUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          details: [
            "Implemented TTL retention cleanup, HTML escaping, env-only secret loading, healthcheck, and a non-root Dockerfile (4 unit tests).",
          ],
        },
      ],
      skillGroups: [
        {
          title: "Web & AI Product Engineering",
          items: "Next.js 15, React, TypeScript, Tailwind CSS, Playwright, Gemini API, Stripe Test Mode, Firebase",
          provenIn: "FunnelLens & multi-locale portfolio (RU/EN/KK/ZH)",
        },
        {
          title: "Python & Backend Tooling",
          items: "Python 3, SQL (SQLite), Docker, Telethon, unittest, REST/JSON, standard-library CLI",
          provenIn: "Web Security Headers Auditor, Telegram Audit Archiver",
        },
        {
          title: "Security & Operations",
          items: "HTTP/HTTPS, OWASP Headers, CORS, TLS, Burp Suite, Wireshark, Nmap, Windows/PowerShell, Linux CLI",
          provenIn: "AITU Cybersecurity & College of Management internship",
        },
        {
          title: "ML Benchmarking",
          items: "PyTorch, QLoRA, Qwen2, runtime & peak VRAM profiling on Kaggle T4",
          provenIn: "Decentrathon 6.0 (Team Toak)",
        },
      ],
      contactSub: "Telegram @yobxes, email, and GitHub open directly.",
    },
    palette: {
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
        jumpFunnellens: "FunnelLens — 3-Layer Interface Slice hero",
        jumpDomPipeline: "How a pin lands (Element → Coordinates → Pin)",
        openFullReport: "Open friction.fields report in FunnelLens",
        jumpDecentrathon: "Decentrathon 6.0 — runtime & VRAM chart",
        jumpSecurity: "Web Security Headers Auditor — live report screen",
        jumpTimeline: "Timeline: experience, projects & education",
        jumpBriefProjects: "Key projects & contribution (HR view)",
        jumpBriefExperience: "Experience & skills (HR view)",
        jumpBriefEducation: "Education & certificates (HR view)",
        downloadCvRu: "Download CV PDF (Russian, Nov 28)",
        downloadCvEn: "Download CV PDF (English, Nov 28)",
        printPdf: "Print / Save full web resume as PDF",
        copyBriefLink: "Copy direct Recruiter Brief link",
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
      funnellens: "FunnelLens",
      domPipeline: "Пин механикасы",
      decentrathon: "Decentrathon",
      security: "HTTP аудитор",
      timeline: "Тәжірибе",
      briefKeyProjects: "Жобалар",
      briefExperience: "Тәжірибе",
      briefSkills: "Дағдылар",
      briefEducation: "Білім",
      cmdHint: "Іздеу",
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
        "Вебке арналған AI-құралдар жасаймын. Менің FunnelLens сервисім ескертуді беттің нақты элементіне байлап, нені түзету керегін көрсетеді.",
      ctaPrimary: "FunnelLens-ті көру",
      ctaTelegram: "Telegram-ға жазу",
      ctaBrief: "Рекрутерге",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "Email көшірілді",
      copiedTelegram: "Telegram @yobxes көшірілді",
      location: "Астана · Қашықтан",
      layerScreen: "01-қабат · LedgerLane кадры (1280×800)",
      layerDom: "02-қабат · DOM шекарасы (ll-phone-field)",
      layerNote: "03-қабат · Ескерту және шешім",
      pinCtaHint: "Себебін ашу үшін пинді басыңыз →",
    },
    funnelDemo: {
      eyebrow: "Интерактивті мысал · тіркелусіз және Gemini-сіз",
      title: "Пин қажетті элементке қалай түседі",
      zeroAuthTag: "1280×800 интерфейс қимасы",
      modeOriginal: "Бастапқы экран",
      modeFixed: "Түзетілген нұсқа",
      pinQuestion: "Бұл жерде телефон неге керек?",
      ruleBadge: "friction.fields · -8 балл",
      explanationTitle: "Келуші неге кідіреді",
      explanationBody: "Адам өнімді әлі көрмеген, ал одан қазірдің өзінде нөмір сұрайды.",
      showFixBtn: "Түзетуді көрсету",
      showOriginalBtn: "Бастапқы күйіне қайту",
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
      howPinLandsLink: "Пин қалай байланады ↓",
      pinStepsHeading: "Пин қажетті элементке қалай түседі",
      pinStepsSubheading:
        "capture.ts → rubric.ts → PinCanvas.tsx нақты кодындағы үш қадам",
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
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel Challenge · Astana Hub · Қазан 2026",
      title: "Qwen2 QLoRA оңтайландыруы (Team Toak)",
      period: "Қазан 2026",
      teamBadge: "Базалық іске қосумен салыстыру (дәлдік сақталды)",
      baselineTitle: "Орындалу уақыты және VRAM шығыны",
      baselineNote: "Салыстыру базасы (100%): оңтайландырусыз Kaggle T4 GPU прогоны",
      speedValue: "1,72×",
      speedLabel: "жылдамдық өсімі",
      speedBaseline: "База (100% уақыт)",
      speedAfter: "58% уақыт · 1,72× жылдам",
      vramValue: "13,7×",
      vramLabel: "аз VRAM шығыны",
      vramBaseline: "База (100% GPU жады)",
      vramAfter: "7,3% (~1 ГБ VRAM)",
      allHeadline: "1,72× жылдам · 13,7× аз VRAM",
      allDetail: "Сапаны сақтай отырып орындалу уақытын қысқартып, VRAM шығынын ~1 ГБ деңгейіне түсірдік.",
      speedHeadline: "1,72× жылдам",
      speedDetail: "Kaggle T4 GPU-да прогон уақыты бастапқы күйінің 58%-ына дейін қысқарды.",
      vramHeadline: "13,7× аз VRAM",
      vramDetail: "Пиктік видеожад ~1 ГБ дейін (базаның 7,3%-ы) төмендеді.",
      metricTabs: {
        all: "Екі метрика",
        speed: "Уақыт",
        vram: "VRAM жады",
      },
      myRoleTitle: "Toak командасындағы менің жеке үлесім",
      myRoleBody:
        "Шектеулі Kaggle T4 GPU-да қайталанатын QLoRA іске қосуларын баптадым, итерацияларды салыстырып, уақыт пен пиктік VRAM-ды профильдедім.",
      stack: ["Python", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
    },
    securityAuditor: {
      eyebrow: "Жұмыс есебі · Сыртқы кітапханасыз Python CLI",
      title: "Web Security Headers Auditor",
      summary:
        "/vulnerable есебінің кез келген жолын басыңыз немесе /hardened күйіне ауысып, нақты дәлел мен түзету тақырыбын көріңіз (4/4 unittest).",
      repoLabel: "Код және есептер GitHub-та",
      tabVulnerable: "/vulnerable",
      tabHardened: "/hardened",
      scoreVulnerable: "Score: 0 / 100 · Grade F · Apache/2.4.49",
      scoreHardened: "Score: 96 / 100 · Grade A+ · Қорғаныс қосылған",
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
      goalsTitle: "Келесі өсу бағыты",
      whyTeam:
        "AI Product Engineer ретінде дамып, 20+ тілдегі өнімдерді прототиптен продакшнға дейін жеткізіп, код-ревью мен нақты браузер тексерулері арқылы өскім келеді.",
      goals: [
        "Next.js, TypeScript, Playwright, Firebase және Stripe стекімен релиз жасау",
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
      statusBadge: "Тағылымдама және Junior AI Product / Web / Security рөлдеріне ашықпын",
      name: "Темірлан Рахым",
      roleTitle: "AITU 3-курс студенті (Киберқауіпсіздік) · AI Product & Web Engineer",
      location: "Астана · Қашықтан",
      intro:
        "Вебке арналған AI-құралдар, Python қауіпсіздік утилиталары және қайталанатын ML-бенчмарктар жасаймын. Әр нәтижені тірі сілтеме мен код арқылы дәлелдеймін.",
      downloadCvBtn: "CV жүктеу",
      cvLangLabel: "PDF тілі:",
      cvPdfNote:
        "PDF-файлдар — 28 қарашадағы IT & Security түйіндемесі; FunnelLens кіретін толық веб-нұсқа «Басып шығару / PDF сақтау» арқылы ашылады.",
      printPdfBtn: "Басып шығару / PDF сақтау",
      contactBtn: "Байланысу",
      projectsBtn: "Жобаларды көру",
      copyLinkBtn: "Сілтемені көшіру",
      copiedLink: "«Рекрутерге» режимінің сілтемесі көшірілді",
      portfolioSwitchBtn: "«Портфолио» режимін ашу",
      sectionTitles: {
        keyProjects: "Үш негізгі жоба және жеке үлесім",
        experience: "Тәжірибе және аудит сервисі",
        skills: "Жобаларға байланған дағдылар",
        education: "Білім",
        languages: "Тілдер",
        certificates: "Сертификаттар (тексеру сілтемелері)",
        contact: "Тікелей байланыс",
        detailsOpen: "Техникалық егжей-тегжейі",
        detailsClose: "Жасыру",
        provenLabel: "Қолданылған жоба:",
      },
      keyProjects: [
        {
          id: "funnellens",
          title: "FunnelLens",
          period: "2026 · Next.js 15 / Gemini / Playwright",
          badge: "Демо + код",
          oneLineContribution:
            "AI ескертулерін нақты DOM түйіндеріне байлап, серверде ұпай есептейтін CRO-аудит веб-қосымшасын толық жасап шықтым.",
          proofLabel: "friction.fields есебін ашу",
          proofUrl: buildDeepLinkReportUrl("kk"),
          secondaryProofLabel: "GitHub",
          secondaryProofUrl: "https://github.com/Aspart7/funnellens",
          details: [
            "capture.ts getBoundingClientRect() координаттарын 1280×800 кадрына пайызбен аударады.",
            "rubric.ts (normalizeAndScoreAudit) elementId-ді тексеріп, 12 ереже мен 6 санат бойынша баға береді.",
          ],
        },
        {
          id: "decentrathon",
          title: "Decentrathon 6.0 — Soup Kernel Challenge (Team Toak)",
          period: "Қазан 2026 · Astana Hub",
          badge: "1,72× жылдам · 13,7× аз VRAM",
          oneLineContribution:
            "Жеке үлесім: Kaggle T4 GPU-да қайталанатын QLoRA прогондарын баптап, уақыт пен VRAM-ды өлшедім.",
          teamContext: "Team Toak нәтижесі: дәлдікті сақтай отырып 1,72× жылдамдату және 13,7× аз VRAM (~1 ГБ).",
          proofLabel: "Салыстыру графигін ашу",
          proofUrl: "#decentrathon",
          details: [
            "Әр итерациядан кейін Kaggle T4 картасында орындалу уақыты мен пиктік жадты тіркеп отырдым.",
          ],
        },
        {
          id: "security-auditor",
          title: "Web Security Headers Auditor",
          period: "2026 · Python CLI",
          badge: "Код + 4/4 тест",
          oneLineContribution:
            "OWASP тақырыптарын, cookie жалаушаларын, CORS және TLS параметрлерін тексеретін тәуелсіз Python CLI жаздым.",
          proofLabel: "GitHub коды мен есептері",
          proofUrl: "https://github.com/Aspart7/web-security-auditor",
          details: [
            "/vulnerable (0/100 Grade F) және /hardened (96/100 Grade A+) стендтерімен 4 unittest қамтылған.",
          ],
        },
      ],
      experience: [
        {
          id: "college-intern",
          title: "IT-қолдау және AI-жобалар стажёры",
          org: "«Басқару колледжі» ЖШС, Астана",
          period: "Жаз 2026",
          summary:
            "AI-зертханада 10+ Windows компьютерін және корпоративтік LLM аккаунттарын баптап, қызмет көрсеттім.",
          details: ["Студенттер үлгерімі кестелерін жүйелеп, оқу силлабустарын дайындауға көмектестім."],
        },
        {
          id: "telegram-archiver",
          title: "Telegram Audit Archiver",
          org: "Жеке жоба · Docker / Python / SQLite",
          period: "2026",
          summary:
            "Чаттағы түзетулер мен өшірулерді бақылайтын, SQLite қолданатын Docker/Python сервисін жасадым.",
          proofLabel: "GitHub",
          proofUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          details: ["TTL тазалау, HTML экрандау, env құпиялары және non-root Dockerfile (4 тест)."],
        },
      ],
      skillGroups: [
        {
          title: "Веб және AI өнімдері",
          items: "Next.js 15, React, TypeScript, Tailwind CSS, Playwright, Gemini API, Stripe Test, Firebase",
          provenIn: "FunnelLens және 4 тілді портфолио",
        },
        {
          title: "Python және бэкенд",
          items: "Python 3, SQL (SQLite), Docker, Telethon, unittest, JSON/CLI",
          provenIn: "Web Security Headers Auditor, Telegram Audit Archiver",
        },
        {
          title: "Қауіпсіздік және инфра",
          items: "HTTP/HTTPS, OWASP, CORS, TLS, Burp Suite, Wireshark, Nmap, Windows/PowerShell, Linux CLI",
          provenIn: "AITU Киберқауіпсіздік және колледж стажировкасы",
        },
        {
          title: "ML бенчмаркинг",
          items: "PyTorch, QLoRA, Qwen2, Kaggle T4 профильдеу",
          provenIn: "Decentrathon 6.0 (Team Toak)",
        },
      ],
      contactSub: "Telegram @yobxes, пошта және GitHub тікелей ашылады.",
    },
    palette: {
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
        jumpFunnellens: "FunnelLens — 3 қабатты интерфейс қимасы",
        jumpDomPipeline: "Пин қалай түседі (Элемент → Координаттар → Пин)",
        openFullReport: "FunnelLens-те friction.fields есебін ашу",
        jumpDecentrathon: "Decentrathon 6.0 — уақыт және VRAM графигі",
        jumpSecurity: "Web Security Headers Auditor — жұмыс есебі",
        jumpTimeline: "Хронология: тәжірибе және білім",
        jumpBriefProjects: "Негізгі жобалар мен үлес (HR режимі)",
        jumpBriefExperience: "Тәжірибе және дағдылар (HR режимі)",
        jumpBriefEducation: "Білім және сертификаттар (HR режимі)",
        downloadCvRu: "CV PDF жүктеу (Русский, 28 нояб)",
        downloadCvEn: "CV PDF жүктеу (English, Nov 28)",
        printPdf: "Толық веб-нұсқаны PDF ретінде басып шығару",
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
      funnellens: "界面分层",
      domPipeline: "定位机制",
      decentrathon: "Decentrathon",
      security: "安全审计报告",
      timeline: "经历",
      briefKeyProjects: "核心项目",
      briefExperience: "实践经历",
      briefSkills: "技能矩阵",
      briefEducation: "教育背景",
      cmdHint: "搜索",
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
        "我专注于开发实用型 Web AI 工具。FunnelLens 将诊断直接锚定到真实页面 DOM 节点，并给出可直接落地的修复方案。",
      ctaPrimary: "体验 FunnelLens",
      ctaTelegram: "Telegram 联系我",
      ctaBrief: "招聘简报",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "已复制邮箱",
      copiedTelegram: "已复制 @yobxes",
      location: "阿斯塔纳 · 远程",
      layerScreen: "第 01 层 · LedgerLane 实屏截取 (1280×800)",
      layerDom: "第 02 层 · 半透明 DOM 边界盒 (ll-phone-field)",
      layerNote: "第 03 层 · 浮动诊断卡",
      pinCtaHint: "点击图钉查看问题原因 →",
    },
    funnelDemo: {
      eyebrow: "交互演示 · 无需登录或调用 Gemini",
      title: "图钉如何精准落到指定元素上",
      zeroAuthTag: "1280×800 界面剖面",
      modeOriginal: "原始页面",
      modeFixed: "修复对比",
      pinQuestion: "为什么这里要填电话？",
      ruleBadge: "friction.fields · -8 分",
      explanationTitle: "访客为什么会流失",
      explanationBody: "访客甚至还没体验到产品本身，就被强制要求留下电话号码。",
      showFixBtn: "查看修复方案",
      showOriginalBtn: "恢复原始页面",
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
      howPinLandsLink: "查看坐标定位流水线 ↓",
      pinStepsHeading: "图钉如何精准落到指定元素上",
      pinStepsSubheading: "对应真实源码 capture.ts → rubric.ts → PinCanvas.tsx 的三步机制",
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
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel 挑战赛 · Astana Hub · 2026年10月",
      title: "Qwen2 QLoRA 微调加速与显存优化",
      period: "2026年10月",
      teamBadge: "Team Toak 整体成果（精度保持不变）",
      baselineTitle: "运行时长与峰值显存对比",
      baselineNote: "对比基线 (100%)：未做 Kernel 优化前的 Kaggle T4 初始 Qwen2 QLoRA 运行",
      speedValue: "1.72×",
      speedLabel: "运行加速",
      speedBaseline: "基线 (100% 时长)",
      speedAfter: "58% 时长 · 提速 1.72×",
      vramValue: "13.7×",
      vramLabel: "显存降低",
      vramBaseline: "基线 (100% 显存)",
      vramAfter: "7.3%（约 1 GB 峰值）",
      allHeadline: "提速 1.72× · 显存降低 13.7×",
      allDetail: "在精度不变前提下缩短训练用时，并将峰值显存压缩至约 1 GB。",
      speedHeadline: "提速 1.72×",
      speedDetail: "Kaggle T4 单卡运行时长降至初始基线的 58%。",
      vramHeadline: "显存降低 13.7×",
      vramDetail: "峰值显存占用压缩至约 1 GB（基线的 7.3%）。",
      metricTabs: {
        all: "全部指标",
        speed: "运行时长",
        vram: "峰值显存 (VRAM)",
      },
      myRoleTitle: "我在 Toak 团队中的个人贡献",
      myRoleBody:
        "在显存受限的 Kaggle T4 GPU 上配置可复现的 QLoRA 评测运行，逐轮对比效果并剖析运行时长与峰值 VRAM。",
      stack: ["Python", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
    },
    securityAuditor: {
      eyebrow: "真实报告检查器 · 零依赖 Python CLI",
      title: "Web Security Headers Auditor",
      summary:
        "点击 /vulnerable 报告中的任意问题行，或切换到 /hardened 查看真实响应证据与修复头配置（4/4 unittest 通过）。",
      repoLabel: "GitHub 源码与报告示例",
      tabVulnerable: "/vulnerable",
      tabHardened: "/hardened",
      scoreVulnerable: "Score: 0 / 100 · Grade F · Apache/2.4.49",
      scoreHardened: "Score: 96 / 100 · Grade A+ · 安全头已加固",
      vulnerableCaption: "当前目标：/vulnerable (vulnerable_report.json)",
      hardenedCaption: "当前目标：/hardened (hardened_report.html)",
      selectRowHint: "点击左侧任意扫描行，查看 OWASP 风险说明与配置建议",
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
      goalsTitle: "期望深耕的方向",
      whyTeam:
        "我希望成长为 AI Product Engineer：面向多语言用户把想法稳定交付到生产环境，在代码评审和真实浏览器验证中持续精进。",
      goals: [
        "基于 Next.js、TypeScript、Playwright、Firebase 与 Stripe 端到端交付功能",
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
      statusBadge: "可投递实习及初级 AI Product / Web / 安全工程岗位",
      name: "Temirlan Rakhym（铁木尔兰）",
      roleTitle: "AITU 网络安全专业大三学生 · AI 产品与 Web 工程师",
      location: "阿斯塔纳 · 远程",
      intro:
        "专注开发实用型 Web AI 工具、Python 安全审计 CLI 与可复现的 ML 性能基线评估。每项能力均配有真实线上演示或仓库验证。",
      downloadCvBtn: "下载简历 CV",
      cvLangLabel: "PDF 语言：",
      cvPdfNote:
        "PDF 为 11 月 28 日版 IT & Security 方向简历；如需包含 FunnelLens 的完整网页简历，请点击“打印 / 保存为 PDF”。",
      printPdfBtn: "打印 / 保存为 PDF",
      contactBtn: "联系我",
      projectsBtn: "查看项目",
      copyLinkBtn: "复制链接",
      copiedLink: "已复制招聘简报模式链接",
      portfolioSwitchBtn: "打开作品集模式",
      sectionTitles: {
        keyProjects: "三个核心项目与个人贡献",
        experience: "实习与工程实践",
        skills: "对应项目实践的技能",
        education: "教育背景",
        languages: "语言能力",
        certificates: "认证证书（点击核验）",
        contact: "直接联系方式",
        detailsOpen: "技术细节",
        detailsClose: "收起细节",
        provenLabel: "实践来源：",
      },
      keyProjects: [
        {
          id: "funnellens",
          title: "FunnelLens",
          period: "2026 · Next.js 15 / Gemini / Playwright",
          badge: "线上演示 + 源码",
          oneLineContribution:
            "独立设计并完成首屏 CRO 审计 Web 应用，将 AI 诊断精准锚定到 DOM 节点坐标并由服务端执行规则计分。",
          proofLabel: "打开 friction.fields 报告",
          proofUrl: buildDeepLinkReportUrl("zh"),
          secondaryProofLabel: "GitHub",
          secondaryProofUrl: "https://github.com/Aspart7/funnellens",
          details: [
            "Playwright（capture.ts）基于 1280×800 将 getBoundingClientRect() 归一化为百分比坐标。",
            "rubric.ts 在服务端校验 elementId 并计算 6 维度 12 规则权重分。",
          ],
        },
        {
          id: "decentrathon",
          title: "Decentrathon 6.0 — Soup Kernel 挑战赛 (Team Toak)",
          period: "2026年10月 · Astana Hub",
          badge: "提速 1.72× · 显存降 13.7×",
          oneLineContribution:
            "个人贡献：在 Kaggle T4 上配置可复现的 QLoRA 评测运行，持续记录运行时长与峰值 VRAM 对比数据。",
          teamContext: "Team Toak 整体成果：精度不变前提下实现 1.72× 加速及 13.7× 显存降幅（约 1 GB）。",
          proofLabel: "查看性能对比图",
          proofUrl: "#decentrathon",
          details: [
            "在显存受限的 T4 GPU 上核验不同优化版本的运行时长与显存峰值。",
          ],
        },
        {
          id: "security-auditor",
          title: "Web Security Headers Auditor",
          period: "2026 · Python CLI",
          badge: "源码 + 4/4 测试",
          oneLineContribution:
            "独立编写零外部依赖的 Python CLI，审计 OWASP HTTP 头、Cookie 安全属性、CORS 反射与 TLS。",
          proofLabel: "查看 GitHub 源码",
          proofUrl: "https://github.com/Aspart7/web-security-auditor",
          details: [
            "自带 /vulnerable（0/100 F）与 /hardened（96/100 A+）测试靶场及 4 项单元测试。",
          ],
        },
      ],
      experience: [
        {
          id: "college-intern",
          title: "IT 支持与 AI 项目实习生",
          org: "College of Management LLP，阿斯塔纳",
          period: "2026暑期",
          summary: "负责 AI 实验室 10+ 台 Windows 主机与企业级 LLM 工作区账号维护。",
          details: ["整理分析学生成绩表，并用表格自动化与 LLM 辅助准备课程大纲。"],
        },
        {
          id: "telegram-archiver",
          title: "Telegram Audit Archiver",
          org: "个人项目 · Docker / Python / SQLite",
          period: "2026",
          summary: "构建容器化群组消息审计服务，跟踪消息修改与删除并安全写入 SQLite。",
          proofLabel: "GitHub",
          proofUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          details: ["支持 TTL 自动过期清理、HTML 转义、env 密钥注入与非 root Dockerfile（4 项单测）。"],
        },
      ],
      skillGroups: [
        {
          title: "Web 与 AI 应用开发",
          items: "Next.js 15, React, TypeScript, Tailwind CSS, Playwright, Gemini API, Stripe Test, Firebase",
          provenIn: "FunnelLens 与 4 语言作品集",
        },
        {
          title: "Python 与后端工程",
          items: "Python 3, SQL (SQLite), Docker, Telethon, unittest, 标准库 CLI",
          provenIn: "Web Security Headers Auditor, Telegram Audit Archiver",
        },
        {
          title: "网络安全与运维",
          items: "HTTP/HTTPS, OWASP, CORS, TLS, Burp Suite, Wireshark, Nmap, Windows/PowerShell, Linux CLI",
          provenIn: "AITU 网络安全课程与实验室实习",
        },
        {
          title: "ML 基准评测",
          items: "PyTorch, QLoRA, Qwen2, Kaggle T4 时长与显存剖析",
          provenIn: "Decentrathon 6.0 (Team Toak)",
        },
      ],
      contactSub: "Telegram @yobxes、邮箱与 GitHub 均可直接打开。",
    },
    palette: {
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
        jumpFunnellens: "FunnelLens — 3 层界面剖面封面",
        jumpDomPipeline: "图钉如何精准定位 (元素 → 坐标 → 图钉)",
        openFullReport: "在 FunnelLens 打开 friction.fields 报告",
        jumpDecentrathon: "Decentrathon 6.0 — 加速与显存图表",
        jumpSecurity: "Web Security Headers Auditor — 交互报告屏幕",
        jumpTimeline: "经历与教育时间线",
        jumpBriefProjects: "核心项目与贡献（HR 模式）",
        jumpBriefExperience: "实践与技能（HR 模式）",
        jumpBriefEducation: "教育与证书（HR 模式）",
        downloadCvRu: "下载俄语简历 PDF (11月28日)",
        downloadCvEn: "下载英语简历 PDF (Nov 28)",
        printPdf: "打印 / 另存完整网页版为 PDF",
        copyBriefLink: "复制招聘简报直达链接",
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
