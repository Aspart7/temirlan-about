"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Tracks `(prefers-reduced-motion: reduce)` safely in SSR and browser.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * Triggers once when the section intersects the viewport, or immediately if reduced-motion is on.
 */
export function useInViewOnce(
  ref: RefObject<HTMLElement | null>,
  rootMargin = "0px 0px -10% 0px"
): boolean {
  const reduced = usePrefersReducedMotion();
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (reduced) {
      setHasEntered(true);
      return;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.14, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced, ref, rootMargin]);

  return reduced || hasEntered;
}

/**
 * Tracks whether a section is currently inside the viewport so ambient GPU animations pause offscreen.
 */
export function useIsVisible(ref: RefObject<HTMLElement | null>): boolean {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.02 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return visible;
}
