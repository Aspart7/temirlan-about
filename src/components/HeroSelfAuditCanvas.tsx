"use client";

import { useEffect, useRef, type RefObject } from "react";
import { MAX_CANVAS_DPR, MOTION_DURATIONS, MOTION_SPRING } from "@/lib/motion/tokens";

interface MeasuredRect {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface AmbientNode {
  bx: number;
  by: number;
  phase: number;
  r: number;
  speed: number;
  tone: "cyan" | "amber";
}

interface SonarRipple {
  x: number;
  y: number;
  born: number;
  tone: "cyan" | "amber";
}

interface EdgeSpark {
  a: number;
  b: number;
  speed: number;
  phase: number;
  tone: "cyan" | "amber";
}

interface EggSpec {
  tag: string;
  text: string;
  accent: string;
}

interface HeroSelfAuditCanvasProps {
  containerRef: RefObject<HTMLElement | null>;
  active: boolean;
  locale: string;
}

type EggMap = Record<string, { before: EggSpec; after?: EggSpec }>;

const EGG_COPY: Record<string, EggMap> = {
  ru: {
    portrait: {
      before: {
        tag: "DEV PROFILE",
        text: "AITU 3 курс · баскетбол и армрестлинг · кофе: ∞",
        accent: "#FFB45B",
      },
    },
    name: {
      before: {
        tag: "<H1>",
        text: "0 багов в продакшене (почти) · нажми Ctrl+K",
        accent: "#FFB45B",
      },
    },
    pitch: {
      before: {
        tag: "STACK",
        text: "Next.js 15 + Playwright + Python + Gemini",
        accent: "#38BDF8",
      },
    },
    "cta-primary": {
      before: {
        tag: "TARGET LOCKED",
        text: "Разбор кейса «куда пропала заявка» ↓",
        accent: "#FFB45B",
      },
    },
    "cta-brief": {
      before: {
        tag: "HR FAST-TRACK",
        text: "Резюме 1 стр. A4 + проверка сертификатов",
        accent: "#34D399",
      },
    },
    "kaspian-stand": {
      before: {
        tag: "X-RAY · ДО",
        text: "Kaspian Flow · потяни экран влево/вправо ↔",
        accent: "#38BDF8",
      },
      after: {
        tag: "X-RAY · ПОСЛЕ",
        text: "Запись в хранилище подтверждена · 200 OK ✓",
        accent: "#34D399",
      },
    },
    "kaspian-banner": {
      before: {
        tag: "SILENT BUG",
        text: "UI показал «Отправлено», но DB insert пропущен (0!)",
        accent: "#F43F5E",
      },
      after: {
        tag: "PATCH VERIFIED",
        text: "appendLead() записал заявку в store (1 запись)",
        accent: "#34D399",
      },
    },
    "kaspian-pin": {
      before: {
        tag: "TRACE PIN",
        text: "Баг пойман Playwright-перехватом /api/stand/original",
        accent: "#FFB45B",
      },
      after: {
        tag: "TRACE FIXED",
        text: "Контракт формы и хранилища полностью синхронизирован",
        accent: "#34D399",
      },
    },
    "kaspian-counter": {
      before: {
        tag: "DB STORE = 0",
        text: "POST /leads -> 200 OK -> /dev/null · заявки терялись",
        accent: "#F43F5E",
      },
      after: {
        tag: "DB STORE = 1",
        text: "store.length === 1 · регрессия закрыта",
        accent: "#34D399",
      },
    },
    "browser-dots": {
      before: {
        tag: "RESPONSIVE QA",
        text: "360px ↔ 1440px · 0px горизонтального переполнения",
        accent: "#38BDF8",
      },
    },
    "contact-tg": {
      before: {
        tag: "TELEGRAM",
        text: "Отвечаю быстрее, чем собирается next build ⚡",
        accent: "#38BDF8",
      },
    },
    "contact-gh": {
      before: {
        tag: "GITHUB",
        text: "4 открытых репозитория с автотестами",
        accent: "#FFB45B",
      },
    },
    "contact-email": {
      before: {
        tag: "CLIPBOARD",
        text: "Один клик — адрес в буфере обмена",
        accent: "#34D399",
      },
    },
  },
  en: {
    portrait: {
      before: {
        tag: "DEV PROFILE",
        text: "AITU Junior · varsity hoops & armwrestling · coffee: ∞",
        accent: "#FFB45B",
      },
    },
    name: {
      before: {
        tag: "<H1>",
        text: "0 production bugs (almost) · press Ctrl+K",
        accent: "#FFB45B",
      },
    },
    pitch: {
      before: {
        tag: "STACK",
        text: "Next.js 15 + Playwright + Python + Gemini",
        accent: "#38BDF8",
      },
    },
    "cta-primary": {
      before: {
        tag: "TARGET LOCKED",
        text: "Jump to the missing-lead breakdown ↓",
        accent: "#FFB45B",
      },
    },
    "cta-brief": {
      before: {
        tag: "HR FAST-TRACK",
        text: "1-page A4 resume + verifiable certificates",
        accent: "#34D399",
      },
    },
    "kaspian-stand": {
      before: {
        tag: "X-RAY · BEFORE",
        text: "Kaspian Flow · drag across screen to wipe ↔",
        accent: "#38BDF8",
      },
      after: {
        tag: "X-RAY · AFTER",
        text: "Persisted to store cleanly · 200 OK ✓",
        accent: "#34D399",
      },
    },
    "kaspian-banner": {
      before: {
        tag: "SILENT BUG",
        text: "UI toasted “Lead sent”, DB insert skipped (0 rows!)",
        accent: "#F43F5E",
      },
      after: {
        tag: "PATCH VERIFIED",
        text: "appendLead() persisted payload into store (1 row)",
        accent: "#34D399",
      },
    },
    "kaspian-pin": {
      before: {
        tag: "TRACE PIN",
        text: "Caught by Playwright interception on /original/leads",
        accent: "#FFB45B",
      },
      after: {
        tag: "TRACE FIXED",
        text: "Form response & storage contract fully aligned",
        accent: "#34D399",
      },
    },
    "kaspian-counter": {
      before: {
        tag: "DB STORE = 0",
        text: "POST /leads -> 200 OK -> /dev/null · dropped lead",
        accent: "#F43F5E",
      },
      after: {
        tag: "DB STORE = 1",
        text: "store.length === 1 · regression closed",
        accent: "#34D399",
      },
    },
    "browser-dots": {
      before: {
        tag: "RESPONSIVE QA",
        text: "360px ↔ 1440px · 0px horizontal overflow",
        accent: "#38BDF8",
      },
    },
    "contact-tg": {
      before: {
        tag: "TELEGRAM",
        text: "Replies faster than next build completes ⚡",
        accent: "#38BDF8",
      },
    },
    "contact-gh": {
      before: {
        tag: "GITHUB",
        text: "4 public repos shipped with automated tests",
        accent: "#FFB45B",
      },
    },
    "contact-email": {
      before: {
        tag: "CLIPBOARD",
        text: "One click copies email directly",
        accent: "#34D399",
      },
    },
  },
  kk: {
    portrait: {
      before: {
        tag: "DEV PROFILE",
        text: "AITU 3-курс · баскетбол және қол күрес · кофе: ∞",
        accent: "#FFB45B",
      },
    },
    name: {
      before: {
        tag: "<H1>",
        text: "Өндірісте 0 қате (дерлік) · Ctrl+K басыңыз",
        accent: "#FFB45B",
      },
    },
    pitch: {
      before: {
        tag: "STACK",
        text: "Next.js 15 + Playwright + Python + Gemini",
        accent: "#38BDF8",
      },
    },
    "cta-primary": {
      before: {
        tag: "TARGET LOCKED",
        text: "Өтінім қайда жоғалғанын көру ↓",
        accent: "#FFB45B",
      },
    },
    "cta-brief": {
      before: {
        tag: "HR FAST-TRACK",
        text: "1 беттік A4 түйіндеме + сертификаттарды тексеру",
        accent: "#34D399",
      },
    },
    "kaspian-stand": {
      before: {
        tag: "X-RAY · ДЕЙІН",
        text: "Kaspian Flow · салыстыру үшін солға/оңға тартыңыз ↔",
        accent: "#38BDF8",
      },
      after: {
        tag: "X-RAY · КЕЙІН",
        text: "Сақтау қоймасына жазу расталды · 200 OK ✓",
        accent: "#34D399",
      },
    },
    "kaspian-banner": {
      before: {
        tag: "SILENT BUG",
        text: "UI «Жіберілді» көрсетті, бірақ DB-ге жазылмады (0!)",
        accent: "#F43F5E",
      },
      after: {
        tag: "PATCH VERIFIED",
        text: "appendLead() өтінімді қоймаға сақтады (1 жазба)",
        accent: "#34D399",
      },
    },
    "kaspian-pin": {
      before: {
        tag: "TRACE PIN",
        text: "Playwright тексерісі /original/leads ақауын тапты",
        accent: "#FFB45B",
      },
      after: {
        tag: "TRACE FIXED",
        text: "Форма мен сақтау қоймасы толық сәйкестендірілді",
        accent: "#34D399",
      },
    },
    "kaspian-counter": {
      before: {
        tag: "DB STORE = 0",
        text: "POST /leads -> 200 OK -> /dev/null · өтінім жоғалды",
        accent: "#F43F5E",
      },
      after: {
        tag: "DB STORE = 1",
        text: "store.length === 1 · регрессия жабылды",
        accent: "#34D399",
      },
    },
    "browser-dots": {
      before: {
        tag: "RESPONSIVE QA",
        text: "360px ↔ 1440px · 0px көлденең асу",
        accent: "#38BDF8",
      },
    },
    "contact-tg": {
      before: {
        tag: "TELEGRAM",
        text: "next build біткенше жауап беремін ⚡",
        accent: "#38BDF8",
      },
    },
    "contact-gh": {
      before: {
        tag: "GITHUB",
        text: "Автотесттері бар 4 ашық репозиторий",
        accent: "#FFB45B",
      },
    },
    "contact-email": {
      before: {
        tag: "CLIPBOARD",
        text: "Бір шерту — пошта буферде",
        accent: "#34D399",
      },
    },
  },
  zh: {
    portrait: {
      before: {
        tag: "DEV PROFILE",
        text: "AITU 大三 · 校队篮球与扳手腕 · 咖啡: ∞",
        accent: "#FFB45B",
      },
    },
    name: {
      before: {
        tag: "<H1>",
        text: "线上 0 Bug（几乎）· 按 Ctrl+K 试试",
        accent: "#FFB45B",
      },
    },
    pitch: {
      before: {
        tag: "STACK",
        text: "Next.js 15 + Playwright + Python + Gemini",
        accent: "#38BDF8",
      },
    },
    "cta-primary": {
      before: {
        tag: "TARGET LOCKED",
        text: "查看表单丢单全链路定位 ↓",
        accent: "#FFB45B",
      },
    },
    "cta-brief": {
      before: {
        tag: "HR FAST-TRACK",
        text: "单页 A4 简历 + 证书核验链接",
        accent: "#34D399",
      },
    },
    "kaspian-stand": {
      before: {
        tag: "X-RAY · 修复前",
        text: "Kaspian Flow · 左右拖拽对比修复前后 ↔",
        accent: "#38BDF8",
      },
      after: {
        tag: "X-RAY · 修复后",
        text: "已确认写入存储 · 200 OK ✓",
        accent: "#34D399",
      },
    },
    "kaspian-banner": {
      before: {
        tag: "SILENT BUG",
        text: "前端提示成功，但数据库写入被跳过 (0 条记录!)",
        accent: "#F43F5E",
      },
      after: {
        tag: "PATCH VERIFIED",
        text: "appendLead() 已写入存储 (1 条记录)",
        accent: "#34D399",
      },
    },
    "kaspian-pin": {
      before: {
        tag: "TRACE PIN",
        text: "Playwright 拦截 /original/leads 捕获静默丢单",
        accent: "#FFB45B",
      },
      after: {
        tag: "TRACE FIXED",
        text: "表单与存储契约已完全对齐",
        accent: "#34D399",
      },
    },
    "kaspian-counter": {
      before: {
        tag: "DB STORE = 0",
        text: "POST /leads -> 200 OK -> /dev/null · 线索丢失",
        accent: "#F43F5E",
      },
      after: {
        tag: "DB STORE = 1",
        text: "store.length === 1 · 回归问题已关闭",
        accent: "#34D399",
      },
    },
    "browser-dots": {
      before: {
        tag: "RESPONSIVE QA",
        text: "360px ↔ 1440px · 0px 横向溢出",
        accent: "#38BDF8",
      },
    },
    "contact-tg": {
      before: {
        tag: "TELEGRAM",
        text: "回复速度比 next build 更快 ⚡",
        accent: "#38BDF8",
      },
    },
    "contact-gh": {
      before: {
        tag: "GITHUB",
        text: "4 个附带自动化测试的开源仓库",
        accent: "#FFB45B",
      },
    },
    "contact-email": {
      before: {
        tag: "CLIPBOARD",
        text: "单击直接复制邮箱地址",
        accent: "#34D399",
      },
    },
  },
};

function drawRoundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawCornerBrackets(
  ctx: CanvasRenderingContext2D,
  box: MeasuredRect,
  alpha: number,
  strokeColor: string,
  bracketLen = 9
) {
  const { x, y, w, h } = box;
  const len = Math.min(bracketLen, w * 0.25, h * 0.4);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y);
  ctx.lineTo(x + len, y);
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + len);
  ctx.moveTo(x, y + h - len);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + len, y + h);
  ctx.moveTo(x + w - len, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
  ctx.restore();
}

function drawXrayBox(
  ctx: CanvasRenderingContext2D,
  box: MeasuredRect,
  alpha: number,
  strokeColor: string,
  badgeColor: string,
  drawLabel: boolean
) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.15;
  ctx.setLineDash([4, 3]);
  ctx.strokeRect(box.x + 0.5, box.y + 0.5, Math.max(0, box.w - 1), Math.max(0, box.h - 1));
  ctx.setLineDash([]);

  if (drawLabel) {
    ctx.font = "600 10px monospace";
    const padX = 5;
    const textW = ctx.measureText(box.label).width + padX * 2;
    const badgeY = Math.max(2, box.y - 16);
    ctx.fillStyle = "rgba(10, 16, 30, 0.92)";
    ctx.fillRect(box.x, badgeY, textW, 14);
    ctx.fillStyle = badgeColor;
    ctx.fillText(box.label, box.x + padX, badgeY + 10.5);
  }
  ctx.restore();
}

/**
 * Dual-layer Canvas 2D self-audit engine:
 * - z-0 backdrop canvas: constellations, traveling data sparks, dual radar sweeps, target corner ticks
 * - z-30 foreground canvas (pointer-events-none): spring X-ray lens circle floating OVER Hero & Kaspian Flow,
 *   rotating reticle, wireframe inspection overlay, click sonar ripples & hover Easter-egg HUD pills.
 */
export function HeroSelfAuditCanvas({
  containerRef,
  active,
  locale,
}: HeroSelfAuditCanvasProps) {
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const lensCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const bgCanvas = bgCanvasRef.current;
    const lensCanvas = lensCanvasRef.current;
    if (!container || !bgCanvas || !lensCanvas || !active) return;

    const bgCtx = bgCanvas.getContext("2d");
    const lensCtx = lensCanvas.getContext("2d");
    if (!bgCtx || !lensCtx) return;

    let auditRects: MeasuredRect[] = [];
    let xrayZones: MeasuredRect[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;

    const nodes: AmbientNode[] = [
      { bx: 0.06, by: 0.14, phase: 0.2, r: 2.3, speed: 0.95, tone: "amber" },
      { bx: 0.15, by: 0.44, phase: 1.8, r: 1.9, speed: 1.15, tone: "cyan" },
      { bx: 0.18, by: 0.85, phase: 1.4, r: 2.1, speed: 1.05, tone: "amber" },
      { bx: 0.31, by: 0.22, phase: 2.6, r: 2.0, speed: 0.85, tone: "cyan" },
      { bx: 0.37, by: 0.1, phase: 2.1, r: 2.5, speed: 0.92, tone: "amber" },
      { bx: 0.43, by: 0.89, phase: 3.3, r: 2.0, speed: 1.1, tone: "cyan" },
      { bx: 0.5, by: 0.52, phase: 0.6, r: 2.1, speed: 0.88, tone: "amber" },
      { bx: 0.61, by: 0.09, phase: 0.9, r: 2.4, speed: 0.98, tone: "cyan" },
      { bx: 0.72, by: 0.92, phase: 2.4, r: 2.0, speed: 1.02, tone: "amber" },
      { bx: 0.84, by: 0.08, phase: 1.2, r: 2.2, speed: 0.9, tone: "cyan" },
      { bx: 0.92, by: 0.19, phase: 2.7, r: 2.2, speed: 1.08, tone: "amber" },
      { bx: 0.95, by: 0.52, phase: 3.9, r: 2.0, speed: 0.96, tone: "cyan" },
      { bx: 0.94, by: 0.81, phase: 4.1, r: 2.3, speed: 0.86, tone: "amber" },
      { bx: 0.04, by: 0.72, phase: 4.9, r: 1.9, speed: 1.12, tone: "cyan" },
    ];

    const sparks: EdgeSpark[] = [
      { a: 0, b: 3, speed: 0.55, phase: 0.1, tone: "cyan" },
      { a: 3, b: 4, speed: 0.72, phase: 0.4, tone: "amber" },
      { a: 4, b: 7, speed: 0.62, phase: 0.8, tone: "cyan" },
      { a: 7, b: 9, speed: 0.68, phase: 0.2, tone: "amber" },
      { a: 1, b: 5, speed: 0.58, phase: 0.6, tone: "cyan" },
      { a: 5, b: 8, speed: 0.66, phase: 0.9, tone: "amber" },
      { a: 10, b: 12, speed: 0.52, phase: 0.3, tone: "cyan" },
    ];

    const measureTargets = () => {
      const cRect = container.getBoundingClientRect();
      width = Math.max(1, cRect.width);
      height = Math.max(1, cRect.height);
      dpr = Math.min(window.devicePixelRatio || 1, MAX_CANVAS_DPR);

      for (const cvs of [bgCanvas, lensCanvas]) {
        cvs.width = Math.round(width * dpr);
        cvs.height = Math.round(height * dpr);
        cvs.style.width = `${width}px`;
        cvs.style.height = `${height}px`;
      }
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lensCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const els = Array.from(container.querySelectorAll<HTMLElement>("[data-audit-target]"));
      auditRects = els.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          label: el.dataset.auditTarget || "node",
          x: Number((r.left - cRect.left).toFixed(2)),
          y: Number((r.top - cRect.top).toFixed(2)),
          w: Number(r.width.toFixed(2)),
          h: Number(r.height.toFixed(2)),
        };
      });
      bgCanvas.dataset.auditRects = JSON.stringify(auditRects);

      const zoneEls = Array.from(container.querySelectorAll<HTMLElement>("[data-xray-zone]"));
      xrayZones = zoneEls.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          label: el.dataset.xrayZone || "zone",
          x: Number((r.left - cRect.left).toFixed(2)),
          y: Number((r.top - cRect.top).toFixed(2)),
          w: Number(r.width.toFixed(2)),
          h: Number(r.height.toFixed(2)),
        };
      });
    };

    measureTargets();

    const startTime = performance.now();
    let rafId = 0;
    let pointerActive = false;
    let activeEgg: string | null = null;
    let activeEggState: "before" | "after" = "before";
    let hudAlpha = 0;

    const springStiff = MOTION_SPRING.stiffness / 1000;
    const springDamp = MOTION_SPRING.damping / 100;

    const lens = {
      x: width * 0.56,
      y: height * 0.24,
      tx: width * 0.56,
      ty: height * 0.24,
      vx: 0,
      vy: 0,
      r: 82,
      tr: 82,
    };

    const trail = {
      x: width * 0.56,
      y: height * 0.24,
    };

    const ripples: SonarRipple[] = [];

    const syncEggFromTarget = (target: EventTarget | null, lx: number, ly: number) => {
      const el = target instanceof HTMLElement ? target : null;
      const eggHost = el?.closest<HTMLElement>("[data-easter-egg]");
      let nextEgg = eggHost?.dataset.easterEgg || null;
      const nextState = eggHost?.dataset.easterState === "after" ? "after" : "before";

      // Upgrade stand hover to specific banner bug callout when cursor hovers the highlighted UI banner box
      if (nextEgg === "kaspian-stand") {
        const bannerBox = xrayZones.find((z) => z.label === "dom · lead-banner");
        if (
          bannerBox &&
          lx >= bannerBox.x - 10 &&
          lx <= bannerBox.x + bannerBox.w + 10 &&
          ly >= bannerBox.y - 10 &&
          ly <= bannerBox.y + bannerBox.h + 10
        ) {
          nextEgg = "kaspian-banner";
        }
      }

      activeEgg = nextEgg;
      activeEggState = nextState;
      lensCanvas.dataset.activeEgg = activeEgg || "";
    };

    const updatePointer = (clientX: number, clientY: number, target: EventTarget | null) => {
      const cRect = container.getBoundingClientRect();
      lens.tx = clientX - cRect.left;
      lens.ty = clientY - cRect.top;
      pointerActive = true;
      syncEggFromTarget(target, lens.tx, lens.ty);
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY, e.target);
    };

    const onPointerDown = (e: PointerEvent) => {
      const cRect = container.getBoundingClientRect();
      ripples.push({
        x: e.clientX - cRect.left,
        y: e.clientY - cRect.top,
        born: performance.now(),
        tone: activeEgg === "kaspian-banner" || activeEgg === "cta-primary" ? "amber" : "cyan",
      });
      if (ripples.length > 6) ripples.shift();
      updatePointer(e.clientX, e.clientY, e.target);
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) updatePointer(touch.clientX, touch.clientY, e.target);
    };

    const onPointerLeave = () => {
      pointerActive = false;
      activeEgg = null;
      lensCanvas.dataset.activeEgg = "";
    };

    const resizeObs = new ResizeObserver(() => measureTargets());
    resizeObs.observe(container);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    container.addEventListener("touchstart", onTouchMove, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: true });

    let prevNow = startTime;
    const eggDict = EGG_COPY[locale] ?? EGG_COPY.ru!;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const dt = Math.min(0.032, Math.max(0.004, (now - prevNow) / 1000));
      prevNow = now;
      const sec = elapsed / 1000;

      // Refresh xray zone rects softly on showcase wipe/scroll/state toggle
      if (Math.floor(elapsed / 260) !== Math.floor((elapsed - dt * 1000) / 260)) {
        const cRect = container.getBoundingClientRect();
        const zoneEls = Array.from(container.querySelectorAll<HTMLElement>("[data-xray-zone]"));
        xrayZones = zoneEls.map((el) => {
          const r = el.getBoundingClientRect();
          return {
            label: el.dataset.xrayZone || "zone",
            x: Number((r.left - cRect.left).toFixed(2)),
            y: Number((r.top - cRect.top).toFixed(2)),
            w: Number(r.width.toFixed(2)),
            h: Number(r.height.toFixed(2)),
          };
        });
      }

      bgCtx.clearRect(0, 0, width, height);
      lensCtx.clearRect(0, 0, width, height);

      // ================= LAYER A: z-0 BACKDROP CONSTELLATION & RADAR =================
      const pts = nodes.map((n) => {
        let px = n.bx * width + Math.cos(sec * n.speed + n.phase) * 18;
        let py = n.by * height + Math.sin(sec * n.speed * 0.92 + n.phase) * 14;
        if (pointerActive) {
          const dx = px - lens.x;
          const dy = py - lens.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 170) {
            const push = (1 - dist / 170) * 14;
            px += (dx / dist) * push;
            py += (dy / dist) * push;
          }
        }
        return {
          x: px,
          y: py,
          r: n.r,
          tone: n.tone,
          pulse: 0.42 + 0.45 * Math.sin(sec * 2.3 + n.phase),
        };
      });

      bgCtx.save();
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i]!.x - pts[j]!.x;
          const dy = pts[i]!.y - pts[j]!.y;
          const dist = Math.hypot(dx, dy);
          const maxEdge = width * 0.32;
          if (dist < maxEdge) {
            bgCtx.strokeStyle = `rgba(56, 189, 248, ${(0.14 * (1 - dist / maxEdge)).toFixed(3)})`;
            bgCtx.lineWidth = 1;
            bgCtx.beginPath();
            bgCtx.moveTo(pts[i]!.x, pts[i]!.y);
            bgCtx.lineTo(pts[j]!.x, pts[j]!.y);
            bgCtx.stroke();
          }
        }
        bgCtx.fillStyle =
          pts[i]!.tone === "amber"
            ? `rgba(255, 180, 91, ${pts[i]!.pulse.toFixed(3)})`
            : `rgba(56, 189, 248, ${pts[i]!.pulse.toFixed(3)})`;
        bgCtx.beginPath();
        bgCtx.arc(pts[i]!.x, pts[i]!.y, pts[i]!.r, 0, Math.PI * 2);
        bgCtx.fill();
      }

      // Traveling data packet sparks between constellation nodes
      for (const sp of sparks) {
        const pA = pts[sp.a];
        const pB = pts[sp.b];
        if (!pA || !pB) continue;
        const t = (sec * sp.speed + sp.phase) % 1;
        const sx = pA.x + (pB.x - pA.x) * t;
        const sy = pA.y + (pB.y - pA.y) * t;
        bgCtx.fillStyle =
          sp.tone === "amber" ? "rgba(255, 180, 91, 0.82)" : "rgba(56, 189, 248, 0.85)";
        bgCtx.beginPath();
        bgCtx.arc(sx, sy, 2.1, 0, Math.PI * 2);
        bgCtx.fill();
      }
      bgCtx.restore();

      // Horizontal amber radar sweep + secondary vertical cyan sweep
      const initialScan = Math.min(1, elapsed / MOTION_DURATIONS.scan);
      const hCycle = (elapsed % 3600) / 3600;
      const beamY = (initialScan < 1 ? initialScan : hCycle) * height;
      const beamAlpha = initialScan < 1 ? 0.34 : 0.18;

      bgCtx.save();
      const gradY = bgCtx.createLinearGradient(0, beamY - 36, 0, beamY + 2);
      gradY.addColorStop(0, "rgba(56, 189, 248, 0)");
      gradY.addColorStop(1, `rgba(255, 180, 91, ${beamAlpha})`);
      bgCtx.fillStyle = gradY;
      bgCtx.fillRect(0, Math.max(0, beamY - 36), width, 38);
      bgCtx.strokeStyle = `rgba(255, 180, 91, ${(beamAlpha * 1.65).toFixed(2)})`;
      bgCtx.lineWidth = 1.1;
      bgCtx.beginPath();
      bgCtx.moveTo(0, beamY);
      bgCtx.lineTo(width, beamY);
      bgCtx.stroke();

      const vCycle = (elapsed % 6400) / 6400;
      const beamX = vCycle * width;
      const gradX = bgCtx.createLinearGradient(beamX - 42, 0, beamX + 2, 0);
      gradX.addColorStop(0, "rgba(56, 189, 248, 0)");
      gradX.addColorStop(1, "rgba(56, 189, 248, 0.12)");
      bgCtx.fillStyle = gradX;
      bgCtx.fillRect(Math.max(0, beamX - 42), 0, 44, height);
      bgCtx.restore();

      // Corner calibration ticks reacting to beam & cursor
      for (const r of auditRects) {
        const distToBeam = Math.abs(beamY - (r.y + r.h * 0.5));
        const proximity = Math.max(0, 1 - distToBeam / 150);
        const cornerAlpha = 0.2 + proximity * 0.35;
        drawCornerBrackets(bgCtx, r, cornerAlpha, "rgba(255, 180, 91, 0.9)");
      }

      // ================= LAYER B: z-30 OVERLAY X-RAY LENS (ABOVE KASPIAN FLOW!) =================
      if (!pointerActive) {
        // Patrol gracefully between hero title top-margin and Kaspian Flow edge when idle
        lens.tx = width * 0.56 + Math.cos(sec * 0.85) * Math.min(115, width * 0.1);
        lens.ty = height * 0.28 + Math.sin(sec * 1.1) * Math.min(48, height * 0.08);
      }

      lens.tr = !pointerActive ? 78 : activeEgg ? 118 : 104;

      const ax = (lens.tx - lens.x) * springStiff * 220 - lens.vx * springDamp * 50;
      const ay = (lens.ty - lens.y) * springStiff * 220 - lens.vy * springDamp * 50;
      lens.vx += ax * dt;
      lens.vy += ay * dt;
      lens.x = Math.max(0, Math.min(width, lens.x + lens.vx * dt));
      lens.y = Math.max(0, Math.min(height, lens.y + lens.vy * dt));
      lens.r += (lens.tr - lens.r) * Math.min(1, dt * 15);

      trail.x += (lens.x - trail.x) * Math.min(1, dt * 8);
      trail.y += (lens.y - trail.y) * Math.min(1, dt * 8);

      const lensOpacity = pointerActive ? 1 : 0.62;
      const overEgg = Boolean(pointerActive && activeEgg);

      // 1. Click sonar ripples above all hero cards
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]!;
        const age = (now - rp.born) / 720;
        if (age >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const rad = 14 + age * 88;
        lensCtx.save();
        lensCtx.globalAlpha = (1 - age) * 0.65;
        lensCtx.strokeStyle = rp.tone === "amber" ? "#FFB45B" : "#38BDF8";
        lensCtx.lineWidth = 1.6;
        lensCtx.beginPath();
        lensCtx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
        lensCtx.stroke();
        lensCtx.restore();
      }

      // 2. Outer spring lag halo ring
      lensCtx.save();
      lensCtx.globalAlpha = lensOpacity * (overEgg ? 0.55 : 0.3);
      lensCtx.strokeStyle = overEgg ? "#FFB45B" : "#38BDF8";
      lensCtx.lineWidth = 1;
      lensCtx.setLineDash([6, 8]);
      lensCtx.beginPath();
      lensCtx.arc(trail.x, trail.y, lens.r + 12, sec * 0.6, sec * 0.6 + Math.PI * 2);
      lensCtx.stroke();
      lensCtx.setLineDash([]);
      lensCtx.restore();

      // 3. Clipped X-Ray glass circle sitting ABOVE Hero & Kaspian Flow
      lensCtx.save();
      lensCtx.globalAlpha = lensOpacity;
      lensCtx.beginPath();
      lensCtx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
      lensCtx.clip();

      // Subtle cool scanner lens tint + subtle forensic micro-grid so white UI stays legible
      const lensFill = lensCtx.createRadialGradient(
        lens.x,
        lens.y,
        lens.r * 0.12,
        lens.x,
        lens.y,
        lens.r
      );
      lensFill.addColorStop(0, "rgba(56, 189, 248, 0.08)");
      lensFill.addColorStop(0.75, "rgba(13, 19, 33, 0.14)");
      lensFill.addColorStop(1, "rgba(13, 19, 33, 0.28)");
      lensCtx.fillStyle = lensFill;
      lensCtx.fillRect(lens.x - lens.r, lens.y - lens.r, lens.r * 2, lens.r * 2);

      // Fine forensic scanner grid lines inside circle
      lensCtx.strokeStyle = "rgba(56, 189, 248, 0.14)";
      lensCtx.lineWidth = 0.75;
      const step = 18;
      const startGX = Math.floor((lens.x - lens.r) / step) * step;
      const startGY = Math.floor((lens.y - lens.r) / step) * step;
      lensCtx.beginPath();
      for (let gx = startGX; gx <= lens.x + lens.r; gx += step) {
        lensCtx.moveTo(gx, lens.y - lens.r);
        lensCtx.lineTo(gx, lens.y + lens.r);
      }
      for (let gy = startGY; gy <= lens.y + lens.r; gy += step) {
        lensCtx.moveTo(lens.x - lens.r, gy);
        lensCtx.lineTo(lens.x + lens.r, gy);
      }
      lensCtx.stroke();

      // Crosshair lines + tiny center pip
      lensCtx.strokeStyle = overEgg ? "rgba(255, 180, 91, 0.34)" : "rgba(56, 189, 248, 0.28)";
      lensCtx.lineWidth = 1;
      lensCtx.beginPath();
      lensCtx.moveTo(lens.x - lens.r, lens.y);
      lensCtx.lineTo(lens.x + lens.r, lens.y);
      lensCtx.moveTo(lens.x, lens.y - lens.r);
      lensCtx.lineTo(lens.x, lens.y + lens.r);
      lensCtx.stroke();

      // Reveal wireframe bounding boxes inside circle for BOTH Hero elements & Kaspian Flow zones!
      for (const r of auditRects) {
        drawXrayBox(
          lensCtx,
          r,
          pointerActive ? 0.65 : 0.34,
          "rgba(56, 189, 248, 0.85)",
          "#FFB45B",
          pointerActive
        );
      }
      for (const z of xrayZones) {
        const isBanner = z.label === "dom · lead-banner";
        drawXrayBox(
          lensCtx,
          z,
          pointerActive ? (isBanner ? 0.82 : 0.62) : 0.3,
          isBanner ? "rgba(244, 63, 94, 0.9)" : "rgba(16, 185, 129, 0.85)",
          isBanner ? "#FDA4AF" : "#6EE7B7",
          pointerActive
        );
      }

      lensCtx.restore();

      // 4. Crisp luminous ring + rotating calibration arcs + degree ticks on perimeter
      lensCtx.save();
      lensCtx.globalAlpha = lensOpacity;
      lensCtx.beginPath();
      lensCtx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
      lensCtx.strokeStyle = overEgg
        ? "rgba(255, 180, 91, 0.78)"
        : pointerActive
          ? "rgba(56, 189, 248, 0.65)"
          : "rgba(56, 189, 248, 0.35)";
      lensCtx.lineWidth = overEgg ? 1.75 : 1.35;
      lensCtx.stroke();

      // Rotating segmented outer gauge arcs
      lensCtx.strokeStyle = overEgg ? "rgba(255, 180, 91, 0.92)" : "rgba(56, 189, 248, 0.82)";
      lensCtx.lineWidth = 2.2;
      const arcAngle = sec * (overEgg ? 1.4 : 0.85);
      for (let k = 0; k < 3; k++) {
        const a0 = arcAngle + (k * Math.PI * 2) / 3;
        lensCtx.beginPath();
        lensCtx.arc(lens.x, lens.y, lens.r + 3.5, a0, a0 + 0.55);
        lensCtx.stroke();
      }

      // Live pointer coordinate pill inside bottom-right arc rim when hovering
      if (pointerActive) {
        const coordText = `X:${Math.round(lens.x)} Y:${Math.round(lens.y)}`;
        lensCtx.font = "600 9.5px monospace";
        const cw = lensCtx.measureText(coordText).width + 10;
        const cx = Math.min(width - cw - 8, Math.max(8, lens.x + lens.r * 0.45));
        const cy = Math.min(height - 20, Math.max(8, lens.y + lens.r * 0.68));
        drawRoundRectPath(lensCtx, cx, cy, cw, 16, 4);
        lensCtx.fillStyle = "rgba(10, 16, 30, 0.88)";
        lensCtx.fill();
        lensCtx.fillStyle = "#7DD3FC";
        lensCtx.fillText(coordText, cx + 5, cy + 11);
      }
      lensCtx.restore();

      // 5. Smooth Forensic Hover Easter-Egg HUD Pill attached cleanly to lens
      const targetHud = overEgg ? 1 : 0;
      hudAlpha += (targetHud - hudAlpha) * Math.min(1, dt * 14);
      if (hudAlpha > 0.03 && activeEgg) {
        const entry = eggDict[activeEgg];
        const spec = entry
          ? activeEggState === "after" && entry.after
            ? entry.after
            : entry.before
          : null;
        if (spec) {
          lensCtx.save();
          lensCtx.globalAlpha = hudAlpha;
          lensCtx.font = "700 10px monospace";
          const tagW = lensCtx.measureText(spec.tag).width;
          lensCtx.font = "500 11.5px system-ui, -apple-system, sans-serif";
          const bodyW = lensCtx.measureText(spec.text).width;

          const padX = 10;
          const gap = 8;
          const dotW = 6;
          const pillW = Math.min(width - 24, padX * 2 + dotW + 6 + tagW + gap + bodyW + 6);
          const pillH = 28;

          // Position near circle edge, auto-flipping away from edges
          let px = lens.x + lens.r * 0.62;
          if (px + pillW > width - 12) {
            px = lens.x - lens.r * 0.62 - pillW;
          }
          px = Math.max(12, Math.min(width - pillW - 12, px));

          let py = lens.y - lens.r - pillH - 6;
          if (py < 10) {
            py = Math.min(height - pillH - 12, lens.y + lens.r + 10);
          }

          // Leader line from lens rim to HUD pill
          lensCtx.strokeStyle = spec.accent;
          lensCtx.globalAlpha = hudAlpha * 0.72;
          lensCtx.lineWidth = 1;
          lensCtx.beginPath();
          lensCtx.moveTo(lens.x, lens.y);
          lensCtx.lineTo(px + pillW * 0.25, py + pillH * 0.5);
          lensCtx.stroke();

          lensCtx.globalAlpha = hudAlpha;
          drawRoundRectPath(lensCtx, px, py, pillW, pillH, 9);
          lensCtx.fillStyle = "rgba(10, 16, 30, 0.94)";
          lensCtx.fill();
          lensCtx.strokeStyle = spec.accent;
          lensCtx.lineWidth = 1.15;
          lensCtx.stroke();

          // Accent LED dot
          lensCtx.fillStyle = spec.accent;
          lensCtx.beginPath();
          lensCtx.arc(px + padX + 3, py + pillH / 2, 3, 0, Math.PI * 2);
          lensCtx.fill();

          // Tag + Easter egg message
          const tagX = px + padX + dotW + 6;
          lensCtx.font = "700 10px monospace";
          lensCtx.fillStyle = spec.accent;
          lensCtx.fillText(spec.tag, tagX, py + 17.5);

          lensCtx.font = "500 11.5px system-ui, -apple-system, sans-serif";
          lensCtx.fillStyle = "#F4F0E8";
          lensCtx.fillText(spec.text, tagX + tagW + gap, py + 17.5, pillW - (tagX - px + tagW + gap + 8));
          lensCtx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("touchstart", onTouchMove);
      container.removeEventListener("touchmove", onTouchMove);
    };
  }, [active, containerRef, locale]);

  return (
    <>
      <canvas
        ref={bgCanvasRef}
        aria-hidden="true"
        data-testid="hero-self-audit-canvas"
        className="pointer-events-none absolute inset-0 z-0 hidden sm:block"
      />
      <canvas
        ref={lensCanvasRef}
        aria-hidden="true"
        data-testid="hero-xray-lens-canvas"
        className="pointer-events-none absolute inset-0 z-30 hidden sm:block"
      />
    </>
  );
}
