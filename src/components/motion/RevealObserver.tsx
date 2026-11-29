"use client";

import { useEffect } from "react";

/**
 * Drives every `[data-reveal]` element on the page with one
 * IntersectionObserver.
 *
 * Content is visible until this mounts. Anything already on screen at that
 * point is left alone, so nothing flashes; only content further down the page
 * is hidden and then revealed as it scrolls in. With reduced motion, or
 * without IntersectionObserver, it does nothing and the page stays static.
 */
export function RevealObserver() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const pending: HTMLElement[] = [];

    for (const element of elements) {
      if (element.getBoundingClientRect().top < window.innerHeight) {
        element.dataset.revealed = "instant";
      } else {
        pending.push(element);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "animate";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );

    root.dataset.revealReady = "";
    for (const element of pending) observer.observe(element);

    return () => {
      observer.disconnect();
      delete root.dataset.revealReady;
    };
  }, []);

  return null;
}
