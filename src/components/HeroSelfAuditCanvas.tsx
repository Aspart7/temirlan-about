"use client";

import { useEffect, useRef, type RefObject } from "react";
import { MAX_CANVAS_DPR, MOTION_DURATIONS, MOTION_SPRING } from "@/lib/motion/tokens";

interface MeasuredTargetRect {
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
}

interface HeroSelfAuditCanvasProps {
  containerRef: RefObject<HTMLElement | null>;
  active: boolean;
  locale: string;
}

/**
 * Client-only Canvas 2D self-audit backdrop (z-0 behind z-10 content):
 * - Measures real getBoundingClientRect() bounds of [data-audit-target] hero elements
 * - Draws soft corner calibration ticks + periodic subtle radar scan sweep
 * - Renders floating ambient telemetry nodes + smooth 128px spring X-ray lens on pointer hover
 */
export function HeroSelfAuditCanvas({
  containerRef,
  active,
  locale,
}: HeroSelfAuditCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || !active) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rects: MeasuredTargetRect[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;

    const nodes: AmbientNode[] = [
      { bx: 0.08, by: 0.16, phase: 0.2, r: 2.2, speed: 0.7 },
      { bx: 0.18, by: 0.84, phase: 1.4, r: 2.0, speed: 0.9 },
      { bx: 0.36, by: 0.12, phase: 2.1, r: 2.4, speed: 0.65 },
      { bx: 0.44, by: 0.88, phase: 3.3, r: 2.0, speed: 0.8 },
      { bx: 0.62, by: 0.1, phase: 0.9, r: 2.3, speed: 0.75 },
      { bx: 0.88, by: 0.15, phase: 2.7, r: 2.1, speed: 0.85 },
      { bx: 0.94, by: 0.76, phase: 4.1, r: 2.2, speed: 0.72 },
    ];

    const measureTargets = () => {
      const cRect = container.getBoundingClientRect();
      width = Math.max(1, cRect.width);
      height = Math.max(1, cRect.height);
      dpr = Math.min(window.devicePixelRatio || 1, MAX_CANVAS_DPR);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const els = Array.from(container.querySelectorAll<HTMLElement>("[data-audit-target]"));
      rects = els.map((el) => {
        const r = el.getBoundingClientRect();
        return {
          label: el.dataset.auditTarget || "node",
          x: Number((r.left - cRect.left).toFixed(2)),
          y: Number((r.top - cRect.top).toFixed(2)),
          w: Number(r.width.toFixed(2)),
          h: Number(r.height.toFixed(2)),
        };
      });

      canvas.dataset.auditRects = JSON.stringify(rects);
    };

    measureTargets();

    const startTime = performance.now();
    let rafId = 0;
    let pointerActive = false;

    const springStiff = MOTION_SPRING.stiffness / 1000;
    const springDamp = MOTION_SPRING.damping / 100;

    const lens = {
      x: width * 0.38,
      y: height * 0.14,
      tx: width * 0.38,
      ty: height * 0.14,
      vx: 0,
      vy: 0,
      r: 124,
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const cRect = container.getBoundingClientRect();
      lens.tx = clientX - cRect.left;
      lens.ty = clientY - cRect.top;
      pointerActive = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) updatePointer(touch.clientX, touch.clientY);
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const resizeObs = new ResizeObserver(() => measureTargets());
    resizeObs.observe(container);

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    container.addEventListener("touchstart", onTouchMove, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: true });

    let prevNow = startTime;

    const drawCornerBrackets = (
      box: MeasuredTargetRect,
      alpha: number,
      strokeColor: string,
      bracketLen = 9
    ) => {
      const { x, y, w, h } = box;
      const len = Math.min(bracketLen, w * 0.25, h * 0.4);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      // Top-left
      ctx.moveTo(x, y + len);
      ctx.lineTo(x, y);
      ctx.lineTo(x + len, y);
      // Top-right
      ctx.moveTo(x + w - len, y);
      ctx.lineTo(x + w, y);
      ctx.lineTo(x + w, y + len);
      // Bottom-left
      ctx.moveTo(x, y + h - len);
      ctx.lineTo(x, y + h);
      ctx.lineTo(x + len, y + h);
      // Bottom-right
      ctx.moveTo(x + w - len, y + h);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x + w, y + h - len);
      ctx.stroke();
      ctx.restore();
    };

    const drawBox = (
      box: MeasuredTargetRect,
      alpha: number,
      strokeColor: string,
      drawLabel: boolean
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(box.x + 0.5, box.y + 0.5, Math.max(0, box.w - 1), Math.max(0, box.h - 1));
      ctx.setLineDash([]);

      if (drawLabel) {
        ctx.font = "600 10px monospace";
        const padX = 5;
        const textW = ctx.measureText(box.label).width + padX * 2;
        const badgeY = Math.max(2, box.y - 16);
        ctx.fillStyle = "rgba(13, 19, 33, 0.9)";
        ctx.fillRect(box.x, badgeY, textW, 14);
        ctx.fillStyle = "#FFB45B";
        ctx.fillText(box.label, box.x + padX, badgeY + 10.5);
      }
      ctx.restore();
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const dt = Math.min(0.032, Math.max(0.004, (now - prevNow) / 1000));
      prevNow = now;
      const sec = elapsed / 1000;

      ctx.clearRect(0, 0, width, height);

      // 1. Floating ambient constellation nodes & hairline connectors in dark grid
      const pts = nodes.map((n) => ({
        x: n.bx * width + Math.cos(sec * n.speed + n.phase) * 14,
        y: n.by * height + Math.sin(sec * n.speed * 0.9 + n.phase) * 10,
        r: n.r,
        pulse: 0.35 + 0.35 * Math.sin(sec * 1.8 + n.phase),
      }));

      ctx.save();
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i]!.x - pts[j]!.x;
          const dy = pts[i]!.y - pts[j]!.y;
          const dist = Math.hypot(dx, dy);
          if (dist < width * 0.34) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(0.08 * (1 - dist / (width * 0.34))).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pts[i]!.x, pts[i]!.y);
            ctx.lineTo(pts[j]!.x, pts[j]!.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(255, 180, 91, ${pts[i]!.pulse.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pts[i]!.x, pts[i]!.y, pts[i]!.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 2. Initial sweep (0 -> 900ms) + subtle periodic background radar cycle every 4.8s
      const initialScan = Math.min(1, elapsed / MOTION_DURATIONS.scan);
      const periodicCycle = (elapsed % 4800) / 4800;
      const beamY = (initialScan < 1 ? initialScan : periodicCycle) * height;
      const beamAlpha = initialScan < 1 ? 0.28 : 0.14;

      ctx.save();
      const grad = ctx.createLinearGradient(0, beamY - 28, 0, beamY + 2);
      grad.addColorStop(0, "rgba(56, 189, 248, 0)");
      grad.addColorStop(1, `rgba(255, 180, 91, ${beamAlpha})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, Math.max(0, beamY - 28), width, 30);
      ctx.strokeStyle = `rgba(255, 180, 91, ${(beamAlpha * 1.4).toFixed(2)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, beamY);
      ctx.lineTo(width, beamY);
      ctx.stroke();
      ctx.restore();

      // 3. Soft corner calibration ticks near tracked elements (high readability, zero clutter)
      for (const r of rects) {
        const distToBeam = Math.abs(beamY - (r.y + r.h * 0.5));
        const proximity = Math.max(0, 1 - distToBeam / 140);
        const cornerAlpha = 0.16 + proximity * 0.24;
        drawCornerBrackets(r, cornerAlpha, "rgba(255, 180, 91, 0.85)");
      }

      // 4. Interactive Spring X-Ray Lens (tracks cursor, or patrols empty top-center margin when idle)
      if (!pointerActive) {
        lens.tx = width * 0.36 + Math.cos(sec * 0.65) * 44;
        lens.ty = height * 0.14 + Math.sin(sec * 0.9) * 18;
      }

      const ax = (lens.tx - lens.x) * springStiff * 90 - lens.vx * springDamp * 9;
      const ay = (lens.ty - lens.y) * springStiff * 90 - lens.vy * springDamp * 9;
      lens.vx += ax * dt;
      lens.vy += ay * dt;
      lens.x += lens.vx * dt;
      lens.y += lens.vy * dt;

      const lensOpacity = pointerActive ? 1 : 0.42;
      ctx.save();
      ctx.globalAlpha = lensOpacity;
      ctx.beginPath();
      ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = "rgba(18, 28, 48, 0.24)";
      ctx.fillRect(lens.x - lens.r, lens.y - lens.r, lens.r * 2, lens.r * 2);

      // Subtle crosshair inside lens
      ctx.strokeStyle = "rgba(56, 189, 248, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(lens.x - lens.r, lens.y);
      ctx.lineTo(lens.x + lens.r, lens.y);
      ctx.moveTo(lens.x, lens.y - lens.r);
      ctx.lineTo(lens.x, lens.y + lens.r);
      ctx.stroke();

      for (const r of rects) {
        drawBox(r, pointerActive ? 0.45 : 0.24, "rgba(56, 189, 248, 0.72)", pointerActive);
      }
      ctx.restore();

      ctx.save();
      ctx.globalAlpha = lensOpacity;
      ctx.beginPath();
      ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
      ctx.strokeStyle = pointerActive ? "rgba(56, 189, 248, 0.42)" : "rgba(56, 189, 248, 0.18)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("touchstart", onTouchMove);
      container.removeEventListener("touchmove", onTouchMove);
    };
  }, [active, containerRef, locale]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-self-audit-canvas"
      className="pointer-events-none absolute inset-0 z-0 hidden sm:block"
    />
  );
}
