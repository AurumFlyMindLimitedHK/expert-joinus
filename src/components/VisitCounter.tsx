"use client";

import { useEffect } from "react";
import { JOINUS_API, JOINUS_ORIGINS } from "@/lib/config";
import type { JoinusSite } from "@/lib/routing";

const COUNTED_KEY = "joinus-visit-counted";

/** Whether this browser session was counted already; marks it as counted. */
function alreadyCounted(): boolean {
  try {
    if (sessionStorage.getItem(COUNTED_KEY)) return true;
    sessionStorage.setItem(COUNTED_KEY, "1");
  } catch {
    // Storage is blocked: count every load rather than none.
  }
  return false;
}

/**
 * Tells the FlyMind API the site was opened, once per browser session, so a refresh isn't a second
 * visit. The API keeps a number per day and nothing about the visitor. Only the public origins
 * count: local and preview runs send nothing.
 */
export function VisitCounter({ site }: { site: JoinusSite }) {
  useEffect(() => {
    if (window.location.origin !== JOINUS_ORIGINS[site] || alreadyCounted()) return;
    // No body and no-cors: the browser sends it without a preflight, and the answer isn't needed.
    fetch(`${JOINUS_API[site]}/analytics/joinus-visit`, {
      method: "POST",
      mode: "no-cors",
      credentials: "omit",
      keepalive: true,
    }).catch(() => {});
  }, [site]);

  return null;
}
