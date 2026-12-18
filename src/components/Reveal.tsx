"use client";

import { useEffect, useLayoutEffect } from "react";

/** The block's CSS fallback animation (joinus.css); none under reduced motion or once shown. */
function fallbackOf(block: Element) {
  return block
    .getAnimations()
    .find((a): a is CSSAnimation => "animationName" in a && a.animationName === "joinus-reveal");
}

/**
 * Fades `.reveal` blocks in as they enter the viewport (the design's reveal-on-scroll). joinus.css
 * reveals whatever is left at 2.5 s, and shows everything at once without JavaScript or under
 * prefers-reduced-motion. A fully shown block gets `.shown`, which drops the finished fallback
 * animation: left attached, it keeps every block on its own compositor layer.
 */
export function Reveal() {
  // The layout's inline script sets `js` on <html> before first paint. In development, Strict
  // Mode's remount resets <html> attributes, so put it back (a no-op in production; Next 16
  // guide "preventing flash before hydration", "Re-applying attributes in development").
  useLayoutEffect(() => {
    document.documentElement.classList.add("js");
  }, []);

  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>(".reveal");
    const show = (block: Element) => block.classList.add("shown");
    if (!("IntersectionObserver" in window)) {
      blocks.forEach(show);
      return;
    }
    // Whatever the fallback reveals (the hero on load, the rest at 2.5 s) is shown once it ends.
    // It is cancelled instead if the block fades in first, which needs nothing more.
    blocks.forEach((block) => fallbackOf(block)?.finished.then(() => show(block), () => {}));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          // Fade in now only while the fallback is still waiting out its delay. One that is
          // already animating (the hero during load) is left to finish, so nothing jumps.
          const waiting = fallbackOf(target)?.effect?.getComputedTiming().progress === null;
          if (!waiting) continue;
          target.classList.add("in");
          const fade = target.getAnimations().filter((a) => "transitionProperty" in a);
          Promise.allSettled(fade.map((a) => a.finished)).then(() => show(target));
        }
      },
      { threshold: 0.12 },
    );
    blocks.forEach((block) => observer.observe(block));
    return () => observer.disconnect();
  }, []);

  return null;
}
