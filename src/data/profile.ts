export type Locale = "ru" | "en" | "kk" | "zh";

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

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  note: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  url: string;
}

export interface LocaleContent {
  nav: {
    funnellens: string;
    decentrathon: string;
    projects: string;
    education: string;
    cmdHint: string;
  };
  hero: {
    eyebrow: string;
    name: string;
    intro: string;
    ctaPrimary: string;
    ctaTelegram: string;
    ctaGithub: string;
    ctaCopyEmail: string;
    copiedEmail: string;
    copiedTelegram: string;
    location: string;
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
    engineeringHeading: string;
    engineeringSummary: string;
    engineeringBullets: string[];
  };
  decentrathon: {
    eyebrow: string;
    title: string;
    period: string;
    teamBadge: string;
    speedValue: string;
    speedLabel: string;
    vramValue: string;
    vramLabel: string;
    myRoleTitle: string;
    myRoleBody: string;
    stack: string[];
  };
  securityAuditor: {
    eyebrow: string;
    title: string;
    summary: string;
    repoLabel: string;
    vulnerableCaption: string;
    hardenedCaption: string;
  };
  compactProjects: {
    title: string;
    items: {
      title: string;
      tag: string;
      period: string;
      summary: string;
      repoUrl?: string;
      repoLabel?: string;
    }[];
  };
  educationSection: {
    title: string;
    items: EducationItem[];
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
  palette: {
    placeholder: string;
    empty: string;
    sectionsGroup: string;
    languagesGroup: string;
    actionsGroup: string;
    copyEmail: string;
    copyTelegram: string;
    openGithub: string;
    openFullReport: string;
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

export const PROFILE_CONTENT: Record<Locale, LocaleContent> = {
  ru: {
    nav: {
      funnellens: "FunnelLens",
      decentrathon: "Decentrathon",
      projects: "Проекты",
      education: "Обучение",
      cmdHint: "Поиск",
    },
    hero: {
      eyebrow: "AI Product & Security · 3 курс AITU",
      name: "Темирлан Рахым",
      intro:
        "Делаю AI-инструменты для веба. Мой FunnelLens показывает прямо на странице, где посетителю приходится гадать и что можно исправить.",
      ctaPrimary: "Попробовать FunnelLens",
      ctaTelegram: "Написать в Telegram",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "Email tamerlanrakhim135@gmail.com скопирован",
      copiedTelegram: "Telegram @yobxes скопирован",
      location: "Астана · Удалённо",
    },
    funnelDemo: {
      eyebrow: "Интерактивный пример · LedgerLane (без регистрации и вызова Gemini)",
      title: "Кликните на янтарный пин или вопрос рядом с полем телефона",
      zeroAuthTag: "1280×800 демо-фрагмент",
      modeOriginal: "Исходный экран",
      modeFixed: "Вариант исправления",
      pinQuestion: "Зачем здесь телефон?",
      ruleBadge: "friction.fields · -8 баллов",
      explanationTitle: "Почему здесь уходят посетители",
      explanationBody: "Человек ещё не видел продукт, а у него уже просят номер.",
      showFixBtn: "Показать исправление",
      showOriginalBtn: "Вернуть исходный экран",
      originalBadge: "Исходная форма LedgerLane",
      fixedBadge: "Исправленная форма",
      phoneLabel: "Work phone *",
      phoneValue: "+1 (555) 014-2200",
      emailLabel: "Work email",
      emailValue: "finance@company.com",
      emailHelper: "Без обязательного звонка с продажами",
      ctaBefore: "Continue",
      ctaAfter: "Open sample approval flow",
      openFullReport: "Открыть это замечание в полном отчёте",
      openLiveApp: "Весь FunnelLens",
      githubRepo: "GitHub",
      engineeringHeading: "Инженерное решение: как пин держится на поле при любой ширине",
      engineeringSummary:
        "Координаты пинов никогда не задаются жёсткими пикселями от макета 1280×800.",
      engineeringBullets: [
        "Playwright (capture.ts) читает getBoundingClientRect() каждого видимого узла и переводит координаты в проценты xPct / yPct / wPct / hPct.",
        "AI не придумывает позицию — выбирает реальный elementId, а normalizeAndScoreAudit (rubric.ts) проверяет ID и при промахе переносит пин на viewport.",
        "PinCanvas.tsx рендерит скриншот внутри контейнера aspect-[16/10] и ставит пин в процентах — поэтому точка не съезжает ни на 390px, ни на 1440px.",
      ],
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel Challenge · Astana Hub · Окт 2026",
      title: "Оптимизация QLoRA дообучения Qwen2 (Team Toak)",
      period: "Окт 2026",
      teamBadge: "Результат команды Toak (точность сохранена)",
      speedValue: "1,72×",
      speedLabel: "ускорение прогона",
      vramValue: "13,7×",
      vramLabel: "меньше VRAM (~1 ГБ вместо базовой)",
      myRoleTitle: "Мой личный вклад",
      myRoleBody:
        "Настраивал воспроизводимые прогоны QLoRA на ограниченной GPU Kaggle T4, сравнивал конфигурации между итерациями и профилировал время выполнения с пиковым потреблением видеопамяти.",
      stack: ["Python", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
    },
    securityAuditor: {
      eyebrow: "Python CLI без зависимостей · Проверка HTTP и TLS",
      title: "Web Security Headers Auditor",
      summary:
        "Сканирует OWASP-заголовки, cookie-флаги, отражение CORS и TLS на собственном локальном стенде /vulnerable и /hardened (4/4 unittest).",
      repoLabel: "Код и отчёты на GitHub",
      vulnerableCaption: "Реальный фрагмент вывода /vulnerable → 0/100 (Grade F)",
      hardenedCaption: "После настройки защиты /hardened → 96/100 (Grade A+)",
    },
    compactProjects: {
      title: "Ещё два практических кейса",
      items: [
        {
          title: "Telegram Audit Archiver",
          tag: "Docker · Python · Telethon · SQLite",
          period: "2026",
          summary:
            "Контейнеризованный сервис аудита модерируемых чатов: потокобезопасный SQLite, автоочистка по TTL, экранирование HTML, секреты только через env и non-root Dockerfile (4 unittest).",
          repoUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          repoLabel: "GitHub",
        },
        {
          title: "Стажировка IT & AI — ТОО «Колледж управления»",
          tag: "Астана · 10+ ПК Windows",
          period: "Лето 2026",
          summary:
            "Настраивал и обслуживал 10+ рабочих станций Windows и корпоративные аккаунты LLM в AI-лаборатории, систематизировал таблицы успеваемости и помогал со структурой силлабусов.",
        },
      ],
    },
    educationSection: {
      title: "Образование и подтверждённые сертификаты",
      items: [
        {
          school: "Astana IT University (AITU)",
          degree: "Бакалавриат: Кибербезопасность (на английском)",
          period: "2024 — Июнь 2027 (3 курс)",
          note: "Сетевая и веб-безопасность, системный анализ, прикладной AI.",
        },
        {
          school: "Astana International University (AIU) × UIBE (Пекин)",
          degree: "Международная торговля (Double-Degree, 1 курс)",
          period: "2023 — 2024",
          note: "Английский и начальный китайский до перевода в IT.",
        },
        {
          school: "Астана БІЛІМ-ИННОВАЦИЯ лицейі (БИЛ)",
          degree: "Среднее образование (STEM)",
          period: "Выпуск 2023",
          note: "Профильная математика и физика.",
        },
      ],
      certsTitle: "Сертификаты (проверяемые ссылки)",
      verifyLabel: "Проверить",
      certs: SHARED_CERTS,
    },
    goalsAndAbout: {
      goalsTitle: "Зачем мне стажировка в SkyWhisper и MonoLotus",
      whyTeam:
        "Хочу расти в AI Product Engineer: выпускать фичи на 20+ языков с помощью Claude Code и Codex, проходить код-ревью у наставника и видеть реальную реакцию пользователей.",
      goals: [
        "Доводить фичи от идеи до продакшена (Next.js, Vercel, Trigger.dev, Firebase, Stripe)",
        "Держать качество локализации на 20+ языков без сломанной вёрстки",
        "Работать через чистые ветки, короткие PR и воспроизводимые проверки",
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
        "Играю за сборные AITU по баскетболу и армрестлингу — привык к регулярной практике и игре в команде.",
      contactTitle: "Связаться со мной",
      contactSub: "Быстрее всего отвечаю в Telegram @yobxes или по почте.",
    },
    palette: {
      placeholder: "Перейти к разделу, сменить язык или открыть FunnelLens...",
      empty: "Ничего не найдено",
      sectionsGroup: "Разделы",
      languagesGroup: "Язык",
      actionsGroup: "Быстрые действия",
      copyEmail: "Скопировать Email (tamerlanrakhim135@gmail.com)",
      copyTelegram: "Скопировать Telegram (@yobxes)",
      openGithub: "Открыть GitHub (github.com/Aspart7)",
      openFullReport: "Открыть отчёт friction.fields в FunnelLens",
      closeHint: "ESC",
    },
    footer: "Темирлан Рахым · Next.js 15, TypeScript, Tailwind CSS · 2026",
  },

  en: {
    nav: {
      funnellens: "FunnelLens",
      decentrathon: "Decentrathon",
      projects: "Projects",
      education: "Education",
      cmdHint: "Search",
    },
    hero: {
      eyebrow: "AI Product & Security · 3rd-Year AITU",
      name: "Temirlan Rakhym",
      intro:
        "I build AI tools for the web. My FunnelLens pins directly on the page where a visitor has to guess and shows what to change.",
      ctaPrimary: "Try FunnelLens",
      ctaTelegram: "Message on Telegram",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "Copied tamerlanrakhim135@gmail.com",
      copiedTelegram: "Copied Telegram @yobxes",
      location: "Astana · Remote",
    },
    funnelDemo: {
      eyebrow: "Interactive Sample · LedgerLane (no login or Gemini call needed)",
      title: "Click the amber pin or question beside the phone input",
      zeroAuthTag: "1280×800 live fragment",
      modeOriginal: "Original screen",
      modeFixed: "Suggested fix",
      pinQuestion: "Why ask for phone here?",
      ruleBadge: "friction.fields · -8 pts",
      explanationTitle: "Why visitors hesitate here",
      explanationBody: "Visitors have not even seen the product yet, and the form already demands a phone number.",
      showFixBtn: "Show fix",
      showOriginalBtn: "Back to original",
      originalBadge: "Original LedgerLane form",
      fixedBadge: "Fixed hero form",
      phoneLabel: "Work phone *",
      phoneValue: "+1 (555) 014-2200",
      emailLabel: "Work email",
      emailValue: "finance@company.com",
      emailHelper: "No sales call required",
      ctaBefore: "Continue",
      ctaAfter: "Open sample approval flow",
      openFullReport: "Open this finding in full report",
      openLiveApp: "Open FunnelLens",
      githubRepo: "GitHub",
      engineeringHeading: "Engineering decision: keeping pins aligned at every screen width",
      engineeringSummary:
        "Pins never rely on hardcoded pixel offsets from a fixed 1280×800 screenshot.",
      engineeringBullets: [
        "capture.ts measures getBoundingClientRect() on visible DOM nodes and normalizes them to xPct / yPct / wPct / hPct.",
        "AI selects an existing elementId instead of guessing numbers; rubric.ts validates every ID and falls back cleanly to the viewport anchor.",
        "PinCanvas.tsx renders captures inside an aspect-[16/10] container with percentage positioning so pins stay locked across 390px and 1440px.",
      ],
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel Challenge · Astana Hub · Oct 2026",
      title: "Qwen2 QLoRA Optimization (Team Toak)",
      period: "Oct 2026",
      teamBadge: "Team Toak result (accuracy preserved)",
      speedValue: "1.72×",
      speedLabel: "faster runs",
      vramValue: "13.7×",
      vramLabel: "lower VRAM (~1 GB footprint)",
      myRoleTitle: "My direct contribution",
      myRoleBody:
        "Configured repeatable QLoRA runs on Kaggle T4 GPUs, compared iteration runs side by side, and profiled runtime and peak VRAM consumption.",
      stack: ["Python", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
    },
    securityAuditor: {
      eyebrow: "Zero-dependency Python CLI · HTTP & TLS checks",
      title: "Web Security Headers Auditor",
      summary:
        "Audits OWASP headers, cookie flags, CORS reflection, and TLS against its built-in /vulnerable and /hardened test targets (4/4 unittest).",
      repoLabel: "Source & sample reports",
      vulnerableCaption: "Real output on /vulnerable → 0/100 (Grade F)",
      hardenedCaption: "After hardening controls /hardened → 96/100 (Grade A+)",
    },
    compactProjects: {
      title: "More hands-on work",
      items: [
        {
          title: "Telegram Audit Archiver",
          tag: "Docker · Python · Telethon · SQLite",
          period: "2026",
          summary:
            "Containerized chat auditing service with thread-safe SQLite storage, TTL retention pruning, HTML escaping, env-only secrets, and non-root Dockerfile (4 unittest).",
          repoUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          repoLabel: "GitHub",
        },
        {
          title: "IT & AI Projects Intern — College of Management LLP",
          tag: "Astana · 10+ Windows workstations",
          period: "Summer 2026",
          summary:
            "Configured and maintained 10+ Windows workstations and corporate LLM accounts in an AI lab; structured student grade tables and assisted with syllabi.",
        },
      ],
    },
    educationSection: {
      title: "Education & Verified Certificates",
      items: [
        {
          school: "Astana IT University (AITU)",
          degree: "B.Sc. in Cybersecurity (English-taught)",
          period: "2024 — June 2027 (3rd Year)",
          note: "Web & network security, systems analysis, applied AI.",
        },
        {
          school: "Astana International University (AIU) × UIBE (Beijing)",
          degree: "International Trade (Double-Degree, 1 Year)",
          period: "2023 — 2024",
          note: "English & introductory Mandarin coursework before transferring to IT.",
        },
        {
          school: "Astana Bilim-Innovation Lyceum (BIL)",
          degree: "High School Diploma (STEM)",
          period: "Class of 2023",
          note: "Mathematics & sciences track.",
        },
      ],
      certsTitle: "Certificates (verifiable links)",
      verifyLabel: "Verify",
      certs: SHARED_CERTS,
    },
    goalsAndAbout: {
      goalsTitle: "Why SkyWhisper & MonoLotus",
      whyTeam:
        "I want to grow into an AI Product Engineer — shipping consumer features across 20+ languages with Claude Code, learning from mentor code reviews, and owning production quality.",
      goals: [
        "Ship end-to-end features with Next.js, Vercel, Trigger.dev, Firebase & Stripe",
        "Keep 20+ language UIs crisp without broken layouts or confusing copy",
        "Work in disciplined Git branches, focused PRs, and automated checks",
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
        "Member of AITU varsity basketball and arm wrestling teams — built around steady training and team discipline.",
      contactTitle: "Get in touch",
      contactSub: "Fastest response on Telegram @yobxes or email.",
    },
    palette: {
      placeholder: "Jump to section, switch language, or open FunnelLens...",
      empty: "No matching command",
      sectionsGroup: "Sections",
      languagesGroup: "Language",
      actionsGroup: "Quick actions",
      copyEmail: "Copy Email (tamerlanrakhim135@gmail.com)",
      copyTelegram: "Copy Telegram (@yobxes)",
      openGithub: "Open GitHub (github.com/Aspart7)",
      openFullReport: "Open friction.fields report in FunnelLens",
      closeHint: "ESC",
    },
    footer: "Temirlan Rakhym · Next.js 15, TypeScript, Tailwind CSS · 2026",
  },

  kk: {
    nav: {
      funnellens: "FunnelLens",
      decentrathon: "Decentrathon",
      projects: "Жобалар",
      education: "Білім",
      cmdHint: "Іздеу",
    },
    hero: {
      eyebrow: "AI Product & Security · AITU 3-курс",
      name: "Темірлан Рахым",
      intro:
        "Вебке арналған AI-құралдар жасаймын. Менің FunnelLens сервисім беттің өзінде келуші қай жерде ойланып қалатынын және нені түзету керегін көрсетеді.",
      ctaPrimary: "FunnelLens-ті көру",
      ctaTelegram: "Telegram-ға жазу",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "Email көшірілді",
      copiedTelegram: "Telegram @yobxes көшірілді",
      location: "Астана · Қашықтан",
    },
    funnelDemo: {
      eyebrow: "Интерактивті мысал · LedgerLane (тіркелусіз және Gemini шақыруынсыз)",
      title: "Телефон өрісінің жанындағы янтарь пинді немесе сұрақты басыңыз",
      zeroAuthTag: "1280×800 үзіндісі",
      modeOriginal: "Бастапқы экран",
      modeFixed: "Түзетілген нұсқа",
      pinQuestion: "Бұл жерде телефон неге керек?",
      ruleBadge: "friction.fields · -8 балл",
      explanationTitle: "Келуші неге кідіреді",
      explanationBody: "Адам өнімді әлі көрмеген, ал одан қазірдің өзінде нөмір сұрайды.",
      showFixBtn: "Түзетуді көрсету",
      showOriginalBtn: "Бастапқы күйіне қайту",
      originalBadge: "LedgerLane бастапқы формасы",
      fixedBadge: "Түзетілген форма",
      phoneLabel: "Work phone *",
      phoneValue: "+1 (555) 014-2200",
      emailLabel: "Work email",
      emailValue: "finance@company.com",
      emailHelper: "Міндетті қоңыраусыз қолжетімді",
      ctaBefore: "Continue",
      ctaAfter: "Open sample approval flow",
      openFullReport: "Бұл ескертуді толық есепте ашу",
      openLiveApp: "Барлық FunnelLens",
      githubRepo: "GitHub",
      engineeringHeading: "Инженерлік шешім: экран ені өзгергенде пин қалай орнында қалады",
      engineeringSummary:
        "Пин координаттары 1280×800 суретіндегі қатып қалған пиксельдерге сүйенбейді.",
      engineeringBullets: [
        "capture.ts көрінетін DOM түйіндерінен getBoundingClientRect() алып, оларды xPct / yPct пайызына айналдырады.",
        "AI санды ойдан таппайды — бар elementId таңдайды, ал rubric.ts ID-ді тексеріп, қате болса viewport-қа ауыстырады.",
        "PinCanvas.tsx макетті aspect-[16/10] ішінде пайызбен орналастырады — 390px пен 1440px экранда пин жылжымайды.",
      ],
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel Challenge · Astana Hub · Қазан 2026",
      title: "Qwen2 QLoRA оңтайландыруы (Team Toak)",
      period: "Қазан 2026",
      teamBadge: "Toak командасының нәтижесі (дәлдік сақталды)",
      speedValue: "1,72×",
      speedLabel: "жылдамырақ орындалу",
      vramValue: "13,7×",
      vramLabel: "азырақ VRAM (~1 ГБ дейін)",
      myRoleTitle: "Менің жеке үлесім",
      myRoleBody:
        "Kaggle T4 GPU-да қайталанатын QLoRA іске қосуларын баптадым, нұсқалар арасындағы көрсеткіштерді салыстырып, уақыт пен VRAM шығынын профильдедім.",
      stack: ["Python", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
    },
    securityAuditor: {
      eyebrow: "Сыртқы кітапханасыз Python CLI · HTTP және TLS",
      title: "Web Security Headers Auditor",
      summary:
        "Өз стендінде (/vulnerable және /hardened) OWASP тақырыптарын, cookie жалаушаларын, CORS және TLS параметрлерін тексереді (4/4 unittest).",
      repoLabel: "Код және есептер GitHub-та",
      vulnerableCaption: "/vulnerable нақты шығысы → 0/100 (Grade F)",
      hardenedCaption: "Қорғаныс қосылған соң /hardened → 96/100 (Grade A+)",
    },
    compactProjects: {
      title: "Қосымша тәжірибелік жобалар",
      items: [
        {
          title: "Telegram Audit Archiver",
          tag: "Docker · Python · Telethon · SQLite",
          period: "2026",
          summary:
            "Модерацияланатын чаттарға арналған контейнер сервис: ағынға қауіпсіз SQLite, TTL тазалау, HTML экрандау және non-root Dockerfile (4 unittest).",
          repoUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          repoLabel: "GitHub",
        },
        {
          title: "IT және AI тағылымдамасы — «Басқару колледжі» ЖШС",
          tag: "Астана · 10+ Windows компьютері",
          period: "Жаз 2026",
          summary:
            "AI-зертханада 10+ Windows станциясы мен корпоративтік LLM аккаунттарын баптап, үлгерім кестелерін жүйеледім.",
        },
      ],
    },
    educationSection: {
      title: "Білім және расталған сертификаттар",
      items: [
        {
          school: "Astana IT University (AITU)",
          degree: "Бакалавриат: Киберқауіпсіздік (ағылшын тілінде)",
          period: "2024 — Маусым 2027 (3-курс)",
          note: "Веб және желілік қауіпсіздік, жүйелік талдау, қолданбалы AI.",
        },
        {
          school: "Astana International University (AIU) × UIBE (Бейжің)",
          degree: "Халықаралық сауда (Double-Degree, 1-курс)",
          period: "2023 — 2024",
          note: "IT мамандығына ауысқанға дейінгі ағылшын және қытай тілі базасы.",
        },
        {
          school: "Астана БІЛІМ-ИННОВАЦИЯ лицейі (БИЛ)",
          degree: "Орта білім (STEM)",
          period: "2023 түлегі",
          note: "Математика және физика бағыты.",
        },
      ],
      certsTitle: "Сертификаттар (тексерілетін сілтемелер)",
      verifyLabel: "Тексеру",
      certs: SHARED_CERTS,
    },
    goalsAndAbout: {
      goalsTitle: "SkyWhisper және MonoLotus тағылымдамасындағы мақсат",
      whyTeam:
        "AI Product Engineer бағытында өскім келеді: Claude Code арқылы 20+ тілдегі өнімдерге фичалар шығарып, ментор ревьюінен өткім келеді.",
      goals: [
        "Next.js, Vercel, Trigger.dev, Firebase және Stripe стекімен релиз жасау",
        "20+ тілде интерфейс сапасы мен орналасуын бұзбай ұстау",
        "Таза Git тармақтары, шағын PR және автотесттермен жұмыс істеу",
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
        "AITU баскетбол және армрестлинг құрама командаларында ойнаймын — командалық тәртіп пен жүйелі дайындыққа үйренгенмін.",
      contactTitle: "Байланыс",
      contactSub: "Ең жылдам жауап Telegram @yobxes немесе пошта арқылы.",
    },
    palette: {
      placeholder: "Бөлімге өту, тілді ауыстыру немесе FunnelLens ашу...",
      empty: "Ештеңе табылмады",
      sectionsGroup: "Бөлімдер",
      languagesGroup: "Тіл",
      actionsGroup: "Әрекеттер",
      copyEmail: "Email көшіру (tamerlanrakhim135@gmail.com)",
      copyTelegram: "Telegram көшіру (@yobxes)",
      openGithub: "GitHub ашу (github.com/Aspart7)",
      openFullReport: "FunnelLens-те friction.fields есебін ашу",
      closeHint: "ESC",
    },
    footer: "Темірлан Рахым · Next.js 15, TypeScript, Tailwind CSS · 2026",
  },

  zh: {
    nav: {
      funnellens: "FunnelLens",
      decentrathon: "Decentrathon",
      projects: "项目",
      education: "教育",
      cmdHint: "搜索",
    },
    hero: {
      eyebrow: "AI 产品与安全方向 · AITU 大三",
      name: "Temirlan Rakhym（铁木尔兰）",
      intro:
        "我专注于开发实用型 Web AI 工具。我的 FunnelLens 能在页面上直接标出让访客猜疑的地方，并给出可落地的修改方案。",
      ctaPrimary: "体验 FunnelLens",
      ctaTelegram: "Telegram 联系我",
      ctaGithub: "GitHub @Aspart7",
      ctaCopyEmail: "tamerlanrakhim135@gmail.com",
      copiedEmail: "已复制邮箱",
      copiedTelegram: "已复制 @yobxes",
      location: "阿斯塔纳 · 远程",
    },
    funnelDemo: {
      eyebrow: "交互演示 · LedgerLane 示例（无需注册或调用 Gemini）",
      title: "点击电话输入框旁的琥珀色图钉或问题标签",
      zeroAuthTag: "1280×800 局部交互",
      modeOriginal: "原始页面",
      modeFixed: "修复对比",
      pinQuestion: "为什么这里要填电话？",
      ruleBadge: "friction.fields · -8 分",
      explanationTitle: "访客为什么会流失",
      explanationBody: "访客甚至还没体验到产品本身，就被强制要求留下电话号码。",
      showFixBtn: "查看修复方案",
      showOriginalBtn: "恢复原始页面",
      originalBadge: "LedgerLane 原始表单",
      fixedBadge: "修复后表单",
      phoneLabel: "Work phone *",
      phoneValue: "+1 (555) 014-2200",
      emailLabel: "Work email",
      emailValue: "finance@company.com",
      emailHelper: "无需强制销售回电",
      ctaBefore: "Continue",
      ctaAfter: "Open sample approval flow",
      openFullReport: "在完整报告中打开此问题",
      openLiveApp: "访问 FunnelLens",
      githubRepo: "GitHub",
      engineeringHeading: "工程实现：图钉如何在任意屏幕宽度下精准贴合元素",
      engineeringSummary: "图钉坐标从不写死在 1280×800 的绝对像素值上。",
      engineeringBullets: [
        "capture.ts 读取可见 DOM 节点的 getBoundingClientRect() 并换算为百分比 xPct / yPct / wPct / hPct。",
        "AI 仅选择已捕获的 elementId，服务端 normalizeAndScoreAudit（rubric.ts）严格校验并在缺省时回退到 viewport。",
        "PinCanvas.tsx 在 aspect-[16/10] 容器内按百分比渲染图钉，保证 390px 与 1440px 下都精准定位。",
      ],
    },
    decentrathon: {
      eyebrow: "Decentrathon 6.0 · Soup Kernel 挑战赛 · Astana Hub · 2026年10月",
      title: "Qwen2 QLoRA 微调加速与显存优化 (Team Toak)",
      period: "2026年10月",
      teamBadge: "Team Toak 团队成果（精度保持不变）",
      speedValue: "1.72×",
      speedLabel: "运行加速",
      vramValue: "13.7×",
      vramLabel: "显存降低（约 1 GB 峰值）",
      myRoleTitle: "我的个人贡献",
      myRoleBody:
        "在显存受限的 Kaggle T4 GPU 上配置可复现的 QLoRA 评测运行，逐轮对比参数结果并采集运行时长与峰值 VRAM 剖析数据。",
      stack: ["Python", "PyTorch", "QLoRA", "Qwen2", "Kaggle T4"],
    },
    securityAuditor: {
      eyebrow: "零第三方依赖 Python CLI · HTTP 与 TLS 审计",
      title: "Web Security Headers Auditor",
      summary:
        "针对自带 /vulnerable 与 /hardened 靶场检测 OWASP 安全头、Cookie 属性、CORS 反射及 TLS 配置（4/4 unittest 通过）。",
      repoLabel: "GitHub 源码与报告示例",
      vulnerableCaption: "/vulnerable 真实扫描输出 → 0/100 (Grade F)",
      hardenedCaption: "加固后 /hardened 真实输出 → 96/100 (Grade A+)",
    },
    compactProjects: {
      title: "更多实践经历",
      items: [
        {
          title: "Telegram Audit Archiver",
          tag: "Docker · Python · Telethon · SQLite",
          period: "2026",
          summary:
            "面向合规群组的容器化归档服务：线程安全 SQLite 存储、TTL 自动过期清理、HTML 转义、纯环境变量密钥及非 root Dockerfile（4 项单元测试）。",
          repoUrl: "https://github.com/Aspart7/telegram-audit-archiver",
          repoLabel: "GitHub",
        },
        {
          title: "IT 支持与 AI 项目实习 — College of Management LLP",
          tag: "阿斯塔纳 · 10+ Windows 工作站",
          period: "2026暑期",
          summary:
            "维护 AI 实验室 10+ 台 Windows 终端与企业 LLM 账号，梳理成绩数据表并协助整理课程大纲结构。",
        },
      ],
    },
    educationSection: {
      title: "教育背景与可核验证书",
      items: [
        {
          school: "Astana IT University (AITU)",
          degree: "网络安全理学学士（全英文）",
          period: "2024 — 2027年6月（大三）",
          note: "侧重网络与 Web 安全、系统分析与应用型 AI 开发。",
        },
        {
          school: "Astana International University (AIU) × 对外经济贸易大学 (UIBE)",
          degree: "国际贸易（双学位项目一年级）",
          period: "2023 — 2024",
          note: "转入 IT 前修读英文与基础中文课程。",
        },
        {
          school: "阿斯塔纳 BIL 理科英才中学",
          degree: "高中毕业（数理方向）",
          period: "2023届",
          note: "数理与全英文基础教育。",
        },
      ],
      certsTitle: "证书（点击核验）",
      verifyLabel: "核验",
      certs: SHARED_CERTS,
    },
    goalsAndAbout: {
      goalsTitle: "期望在 SkyWhisper & MonoLotus 成长的方向",
      whyTeam:
        "我希望成长为一名 AI Product Engineer：用 Claude Code 为全球 20+ 语言用户快速交付功能，并在导师 Code Review 中打磨生产质量。",
      goals: [
        "基于 Next.js、Vercel、Trigger.dev、Firebase 与 Stripe 端到端交付产品功能",
        "保障 20+ 语言界面不破版、提示清晰",
        "遵循小粒度分支、规范 PR 与自动化验证流程",
      ],
      languagesTitle: "语言",
      languages: [
        { name: "俄语", level: "母语 (C2)" },
        { name: "哈萨克语", level: "流利 (C1)" },
        { name: "英语", level: "中高级 (B2)" },
        { name: "中文", level: "基础 (AIU / UIBE)" },
      ],
      livingDetailLabel: "技术之外",
      livingDetailText: "AITU 校篮球队与掰手腕校队成员，习惯持续训练与团队配合。",
      contactTitle: "联系我",
      contactSub: "Telegram @yobxes 或邮件通常都能最快回复。",
    },
    palette: {
      placeholder: "跳转板块、切换语言或打开 FunnelLens...",
      empty: "无匹配结果",
      sectionsGroup: "板块",
      languagesGroup: "语言",
      actionsGroup: "快捷操作",
      copyEmail: "复制邮箱 (tamerlanrakhim135@gmail.com)",
      copyTelegram: "复制 Telegram (@yobxes)",
      openGithub: "打开 GitHub (github.com/Aspart7)",
      openFullReport: "在 FunnelLens 打开 friction.fields 报告",
      closeHint: "ESC",
    },
    footer: "Temirlan Rakhym · Next.js 15, TypeScript, Tailwind CSS · 2026",
  },
};
