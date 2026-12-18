"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { IconLeft, IconRight } from "./icons";

export interface ScreensRailProps {
  /** The section heading, shown left of the arrows. */
  heading: ReactNode;
  prevLabel: string;
  nextLabel: string;
  railLabel: string;
  /** The cards (server-rendered). */
  children: ReactNode;
}

/**
 * The screens carousel: a scroll-snap rail (swipe on touch) with arrow buttons and arrow keys
 * that move one card at a time. Instant instead of smooth under prefers-reduced-motion.
 */
export function ScreensRail({ heading, prevLabel, nextLabel, railLabel, children }: ScreensRailProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const step = (direction: 1 | -1) => {
    const rail = railRef.current;
    const card = rail?.firstElementChild;
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    step(event.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <>
      <div className="sh">
        {heading}
        <div className="nav">
          <button type="button" aria-label={prevLabel} onClick={() => step(-1)}>
            <IconLeft />
          </button>
          <button type="button" aria-label={nextLabel} onClick={() => step(1)}>
            <IconRight />
          </button>
        </div>
      </div>
      <div
        ref={railRef}
        className="rail"
        role="region"
        aria-label={railLabel}
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        {children}
      </div>
    </>
  );
}
