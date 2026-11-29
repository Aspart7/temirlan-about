"use client";

import { useCallback, useEffect, useState, type RefObject } from "react";
import { REDUCED_MOTION_STORAGE_KEY } from "@/lib/motion/tokens";

/**
 * Combines system `(prefers-reduced-motion: reduce)` with the header toggle persisted in localStorage.
 */
export function useReducedMotionControl(): {
  reduced: boolean;
  userOverride: boolean;
  toggleReducedMotion: () => void;
} {
  const [systemReduced, setSystemReduced] = useState(false);
  const [userOverride, setUserOverride] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const saved = window.localStorage.getItem(REDUCED_MOTION_STORAGE_KEY);
      if (saved === "1" || saved === "true") {
        setUserOverride(true);
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }

    if (typeof window.matchMedia === "function") {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      setSystemReduced(mq.matches);
      const onChange = (event: MediaQueryListEvent) => setSystemReduced(event.matches);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
  }, []);

  const reduced = systemReduced || userOverride;

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.reducedMotion = reduced ? "true" : "false";
    }
  }, [reduced]);

  const toggleReducedMotion = useCallback(() => {
    setUserOverride((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(REDUCED_MOTION_STORAGE_KEY, next ? "1" : "0");
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  return { reduced, userOverride, toggleReducedMotion };
}

/**
 * Legacy helper reading dataset / media query for child components.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const compute = () => {
      const attr = document.documentElement.dataset.reducedMotion === "true";
      const mq =
        typeof window.matchMedia === "function" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setReduced(attr || mq);
    };

    compute();

    const mqList =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    mqList?.addEventListener("change", compute);

    const obs = new MutationObserver(compute);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-reduced-motion"],
    });

    return () => {
      mqList?.removeEventListener("change", compute);
      obs.disconnect();
    };
  }, []);

  return reduced;
}

/**
 * Triggers once when a section enters the viewport, or immediately when reduced-motion is active.
 */
export function useInViewOnce(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "120px 0px 120px 0px"
): boolean {
  const reduced = usePrefersReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (reduced) {
      setHasEntered(true);
      return;
    }
    const node = ref.current;
    if (!node) {
      setHasEntered(true);
      return;
    }

    const checkRect = () => {
      const r = node.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (r.top <= vh + 120 && r.bottom >= -120) {
        setHasEntered(true);
        return true;
      }
      return false;
    };

    if (checkRect()) return;

    const safetyTimer = window.setTimeout(() => setHasEntered(true), 1200);
    const onScroll = () => {
      if (checkRect()) {
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setHasEntered(true);
            observer?.disconnect();
          }
        },
        { threshold: 0, rootMargin }
      );
      observer.observe(node);
    }

    return () => {
      window.clearTimeout(safetyTimer);
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, [reduced, ref, rootMargin]);

  return reduced || hasEntered;
}

/**
 * Tracks both viewport visibility and page visibility (`visibilitychange`) so RAF & canvas pause offscreen/in background tabs.
 */
export function useIsVisible(ref: RefObject<HTMLElement | null>): boolean {
  const [inViewport, setInViewport] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState !== "hidden");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInViewport(entry.isIntersecting);
      },
      { threshold: 0.02 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return inViewport && tabVisible;
}

/**
 * Tracks active section ID cleanly for the sliding header navigation indicator.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    setActiveId(sectionIds[0] ?? "");
    if (typeof IntersectionObserver === "undefined" || sectionIds.length === 0) {
      return;
    }

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.intersectionRatio);
        }
        let bestId = "";
        let bestRatio = 0;
        for (const id of sectionIds) {
          const r = ratios.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        }
        if (bestId) setActiveId(bestId);
      },
      { threshold: [0.1, 0.35, 0.6], rootMargin: "-15% 0px -35% 0px" }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}
