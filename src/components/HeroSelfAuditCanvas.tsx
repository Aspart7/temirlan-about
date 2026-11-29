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

interface HeroSelfAuditCanvasProps {
  containerRef: RefObject<HTMLElement | null>;
  active: boolean;
  locale: string;
}

/**
 * Client-only Canvas 2D self-audit overlay:
 * - Reads real getBoundingClientRect() bounds of [data-audit-target] hero elements
 * - Runs a one-time 900ms scan line revealing bounding boxes & dropping 2 spring amber pins on CTA
 * - Drives a 120px spring lens magnifying DOM wireframes under cursor/touch/idle drift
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
      x: width * 0.28,
      y: height * 0.42,
      tx: width * 0.28,
      ty: height * 0.42,
      vx: 0,
      vy: 0,
      r: 120,
    };

    const ctaPin1 = { yOffset: -26, vy: 0 };
    const ctaPin2 = { yOffset: -34, vy: 0 };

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
    let lastDraw = 0;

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

    const drawPin = (x: number, y: number, idxLabel: string, pulseAlpha: number) => {
      ctx.save();
      // Outer quiet pulse
      ctx.beginPath();
      ctx.arc(x, y, 11 + pulseAlpha * 4, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 180, 91, ${0.22 * (1 - pulseAlpha)})`;
      ctx.fill();

      // Core pin badge
      ctx.beginPath();
      ctx.arc(x, y, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = "#FFB45B";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "#0D1321";
      ctx.stroke();

      ctx.fillStyle = "#0D1321";
      ctx.font = "700 9.5px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(idxLabel, x, y + 0.5);
      ctx.restore();
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      if (elapsed > 1800 && !pointerActive && now - lastDraw < 32) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;
      const dt = Math.min(0.032, Math.max(0.004, (now - prevNow) / 1000));
      prevNow = now;

      ctx.clearRect(0, 0, width, height);

      // 1. Scan phase: 0 -> 900ms sweeps down, fade boxes smoothly after 1650ms
      const scanProgress = Math.min(1, elapsed / MOTION_DURATIONS.scan);
      const scanY = scanProgress * height;
      const boxAlpha =
        elapsed < 1200
          ? 0.85
          : Math.max(0, 0.85 * (1 - (elapsed - 1200) / 550));

      if (boxAlpha > 0.01) {
        for (const r of rects) {
          if (scanY >= r.y) {
            drawBox(r, boxAlpha, "rgba(255, 180, 91, 0.85)", true);
          }
        }
      }

      // Draw moving horizontal scan beam during the 900ms pass
      if (scanProgress < 1) {
        ctx.save();
        const grad = ctx.createLinearGradient(0, scanY - 22, 0, scanY + 2);
        grad.addColorStop(0, "rgba(56, 189, 248, 0)");
        grad.addColorStop(1, "rgba(255, 180, 91, 0.35)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, Math.max(0, scanY - 22), width, 24);
        ctx.strokeStyle = "rgba(255, 180, 91, 0.9)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, scanY);
        ctx.lineTo(width, scanY);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Idle gentle drift when user hasn't hovered yet
      if (!pointerActive) {
        const idleT = elapsed * 0.00085;
        lens.tx = width * (0.24 + 0.1 * Math.sin(idleT));
        lens.ty = height * (0.44 + 0.08 * Math.cos(idleT * 1.25));
      }

      // Spring physics for lens (stiffness 260, damping 26 scaled for sub-frame dt)
      const ax = (lens.tx - lens.x) * springStiff * 90 - lens.vx * springDamp * 9;
      const ay = (lens.ty - lens.y) * springStiff * 90 - lens.vy * springDamp * 9;
      lens.vx += ax * dt;
      lens.vy += ay * dt;
      lens.x += lens.vx * dt;
      lens.y += lens.vy * dt;

      // 3. Draw 120px X-ray Lens revealing DOM bounding rects cleanly inside circular clip
      if (elapsed > 350) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
        ctx.clip();

        ctx.fillStyle = "rgba(18, 28, 48, 0.32)";
        ctx.fillRect(lens.x - lens.r, lens.y - lens.r, lens.r * 2, lens.r * 2);

        for (const r of rects) {
          drawBox(r, 0.92, "rgba(56, 189, 248, 0.9)", true);
        }
        ctx.restore();

        // Lens ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(lens.x, lens.y, lens.r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.4)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // 4. Drop 2 spring amber pins onto the primary CTA after scan crosses CTA
      const ctaRect = rects.find((r) => r.label.startsWith("cta"));
      if (ctaRect && elapsed > 620) {
        const a1 = -ctaPin1.yOffset * 180 - ctaPin1.vy * 18;
        ctaPin1.vy += a1 * dt;
        ctaPin1.yOffset += ctaPin1.vy * dt;

        const a2 = -ctaPin2.yOffset * 180 - ctaPin2.vy * 18;
        ctaPin2.vy += a2 * dt;
        ctaPin2.yOffset += ctaPin2.vy * dt;

        const pulse = (elapsed % 2400) / 2400;
        drawPin(ctaRect.x + 8, ctaRect.y - 2 + ctaPin1.yOffset, "1", pulse);
        drawPin(ctaRect.x + ctaRect.w - 8, ctaRect.y + ctaRect.h - 2 + ctaPin2.yOffset, "2", pulse);
      }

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
      className="pointer-events-none absolute inset-0 z-20 hidden sm:block"
    />
  );
}
