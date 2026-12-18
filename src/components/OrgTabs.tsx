"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import Image, { type StaticImageData } from "next/image";

export interface OrgTab {
  label: string;
  caption: string;
  alt: string;
  image: StaticImageData;
}

export interface OrgTabsProps {
  tabs: OrgTab[];
  /** Id of the element that names the tab list (the section heading). */
  labelledBy: string;
}

/**
 * The organizations tabs: each switches the caption and cross-fades the web-workspace
 * screenshot. ARIA tabs pattern: one tab in the tab order, arrows/Home/End move selection.
 */
export function OrgTabs({ tabs, labelledBy }: OrgTabsProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();

  const select = (index: number) => {
    setActive(index);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = tabs.length - 1;
    const next: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in next)) return;
    event.preventDefault();
    select(next[event.key]);
  };

  return (
    <>
      <div className="org-tabs" role="tablist" aria-labelledby={labelledBy} onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* The panel holds nothing focusable, so it takes focus itself (ARIA tabs pattern). */}
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
      >
        <p className="org-cap">{tabs[active].caption}</p>
        <div className="org-win">
          {tabs.map((tab, i) => (
            <Image
              key={tab.label}
              src={tab.image}
              alt={tab.alt}
              fill
              sizes="(max-width: 1240px) 90vw, 1100px"
              className={i === active ? "on" : undefined}
              aria-hidden={i !== active}
            />
          ))}
        </div>
      </div>
    </>
  );
}
