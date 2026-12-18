import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { Reveal } from "./Reveal";

// jsdom has neither IntersectionObserver nor the Web Animations API, so both are faked: each
// block's CSS fallback animation (joinus-reveal in joinus.css) and, once it has `.in`, its fade.
type Deferred = { promise: Promise<void>; resolve: () => void };
function deferred(): Deferred {
  let resolve = () => {};
  const promise = new Promise<void>((r) => (resolve = r));
  return { promise, resolve };
}

const fakes = new Map<Element, { fallback: Deferred; fade: Deferred }>();
function fakesOf(block: Element) {
  let found = fakes.get(block);
  if (!found) fakes.set(block, (found = { fallback: deferred(), fade: deferred() }));
  return found;
}

// data-fallback: "waiting" (still in its 2.5 s delay), "running" (mid-animation), or absent (as
// under reduced motion). A shown block has no animations left, as in the browser.
function getAnimations(this: Element): Animation[] {
  const phase = this.getAttribute("data-fallback");
  if (!phase || this.classList.contains("shown")) return [];
  const { fallback, fade } = fakesOf(this);
  const progress = phase === "waiting" ? null : 0.5;
  const animations: unknown[] = [
    {
      animationName: "joinus-reveal",
      effect: { getComputedTiming: () => ({ progress }) },
      finished: fallback.promise,
    },
  ];
  if (this.classList.contains("in")) {
    animations.push({ transitionProperty: "opacity", finished: fade.promise });
  }
  return animations as Animation[];
}

let enter: (block: Element) => void;
class FakeObserver {
  constructor(callback: IntersectionObserverCallback) {
    enter = (target) =>
      callback(
        [{ isIntersecting: true, target } as unknown as IntersectionObserverEntry],
        this as unknown as IntersectionObserver,
      );
  }
  observe() {}
  unobserve() {}
  disconnect() {}
}

function renderBlocks(...phases: (string | undefined)[]) {
  render(
    <>
      {phases.map((phase, i) => (
        <div key={i} className="reveal" data-testid={`block-${i}`} data-fallback={phase} />
      ))}
      <Reveal />
    </>,
  );
  return phases.map((_, i) => screen.getByTestId(`block-${i}`));
}

beforeEach(() => {
  vi.stubGlobal("IntersectionObserver", FakeObserver);
  Element.prototype.getAnimations = getAnimations;
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete (Element.prototype as { getAnimations?: unknown }).getAnimations;
  fakes.clear();
});

describe("Reveal", () => {
  it("fades in a block that enters before its fallback starts, then marks it shown", async () => {
    const [block] = renderBlocks("waiting");
    enter(block);
    expect(block).toHaveClass("in");
    expect(block).not.toHaveClass("shown");
    fakesOf(block).fade.resolve();
    await waitFor(() => expect(block).toHaveClass("shown"));
  });

  it("leaves a block alone while its fallback runs (the hero on load), then marks it shown", async () => {
    const [hero] = renderBlocks("running");
    enter(hero);
    expect(hero).not.toHaveClass("in");
    fakesOf(hero).fallback.resolve();
    await waitFor(() => expect(hero).toHaveClass("shown"));
    expect(hero).not.toHaveClass("in");
  });

  it("marks a block the fallback revealed as shown, even if it never entered the viewport", async () => {
    const [block] = renderBlocks("waiting");
    fakesOf(block).fallback.resolve();
    await waitFor(() => expect(block).toHaveClass("shown"));
  });

  it("does nothing without a fallback animation (reduced motion: the CSS shows everything)", () => {
    const [block] = renderBlocks(undefined);
    enter(block);
    expect(block).toHaveAttribute("class", "reveal");
  });
});
