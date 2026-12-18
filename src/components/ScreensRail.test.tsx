import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ScreensRail } from "./ScreensRail";

function setReducedMotion(reduce: boolean) {
  window.matchMedia = vi.fn().mockReturnValue({ matches: reduce }) as never;
}

function renderRail() {
  render(
    <ScreensRail
      heading={<h2>Screens</h2>}
      prevLabel="Назад"
      nextLabel="Дальше"
      railLabel="Экраны приложения"
    >
      <figure>one</figure>
      <figure>two</figure>
    </ScreensRail>,
  );
  const rail = screen.getByRole("region", { name: "Экраны приложения" });
  rail.style.columnGap = "28px";
  rail.scrollBy = vi.fn();
  return rail;
}

describe("ScreensRail", () => {
  beforeEach(() => {
    setReducedMotion(false);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      width: 270,
    } as DOMRect);
  });
  afterEach(() => vi.restoreAllMocks());

  it("renders the heading, both arrows and the cards", () => {
    renderRail();
    expect(screen.getByRole("heading", { name: "Screens" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Назад" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Дальше" })).toBeInTheDocument();
    expect(screen.getByText("two")).toBeInTheDocument();
  });

  it("scrolls one card plus the gap per arrow press", () => {
    const rail = renderRail();
    fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
    expect(rail.scrollBy).toHaveBeenLastCalledWith({ left: 298, behavior: "smooth" });
    fireEvent.click(screen.getByRole("button", { name: "Назад" }));
    expect(rail.scrollBy).toHaveBeenLastCalledWith({ left: -298, behavior: "smooth" });
  });

  it("scrolls with the arrow keys when the rail has focus", () => {
    const rail = renderRail();
    fireEvent.keyDown(rail, { key: "ArrowRight" });
    expect(rail.scrollBy).toHaveBeenLastCalledWith({ left: 298, behavior: "smooth" });
    fireEvent.keyDown(rail, { key: "ArrowLeft" });
    expect(rail.scrollBy).toHaveBeenLastCalledWith({ left: -298, behavior: "smooth" });
  });

  it("jumps instead of animating when the user prefers reduced motion", () => {
    setReducedMotion(true);
    const rail = renderRail();
    fireEvent.click(screen.getByRole("button", { name: "Дальше" }));
    expect(rail.scrollBy).toHaveBeenLastCalledWith({ left: 298, behavior: "auto" });
  });
});
