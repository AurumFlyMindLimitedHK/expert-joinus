import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { OrgTabs, type OrgTab } from "./OrgTabs";

const image = { src: "/shot.jpg", width: 1200, height: 750 };
const TABS: OrgTab[] = [
  { label: "Календарь", caption: "Вся неделя центра", alt: "Расписание", image },
  { label: "Клиенты", caption: "Все клиенты центра", alt: "Список клиентов", image },
  { label: "Филиалы", caption: "У каждого филиала", alt: "Отчёт по филиалам", image },
];

function renderTabs() {
  render(
    <>
      <h2 id="org-title">Flymind для организаций</h2>
      <OrgTabs tabs={TABS} labelledBy="org-title" />
    </>,
  );
  return screen.getAllByRole("tab");
}

describe("OrgTabs", () => {
  it("starts on the first tab, labelled by the section heading", () => {
    const tabs = renderTabs();
    expect(screen.getByRole("tablist", { name: "Flymind для организаций" })).toBeInTheDocument();
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(tabs[1]).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("tabpanel", { name: "Календарь" })).toHaveTextContent(
      "Вся неделя центра",
    );
  });

  it("switches caption and screenshot on click", () => {
    const tabs = renderTabs();
    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(tabs[0]).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("tabpanel", { name: "Клиенты" })).toHaveTextContent(
      "Все клиенты центра",
    );
    expect(screen.getByAltText("Список клиентов")).toHaveClass("on");
    expect(screen.getByAltText("Расписание")).not.toHaveClass("on");
  });

  it("moves with arrow keys, Home and End, wrapping around", () => {
    const tabs = renderTabs();
    tabs[0].focus();
    fireEvent.keyDown(tabs[0], { key: "ArrowLeft" });
    expect(tabs[2]).toHaveAttribute("aria-selected", "true");
    expect(tabs[2]).toHaveFocus();
    fireEvent.keyDown(tabs[2], { key: "ArrowRight" });
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    fireEvent.keyDown(tabs[0], { key: "End" });
    expect(tabs[2]).toHaveFocus();
    fireEvent.keyDown(tabs[2], { key: "Home" });
    expect(tabs[0]).toHaveFocus();
  });

  it("keeps only the selected tab in the tab order, then the panel", () => {
    const tabs = renderTabs();
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([0, -1, -1]);
    fireEvent.click(tabs[2]);
    expect(tabs.map((tab) => tab.tabIndex)).toEqual([-1, -1, 0]);
    expect(screen.getByRole("tabpanel")).toHaveAttribute("tabindex", "0");
  });
});
