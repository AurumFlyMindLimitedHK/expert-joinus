/**
 * An inline script that runs while the browser parses the HTML, before first paint, for DOM
 * fixes that must not flash (Next 16 guide: "How to prevent flash before hydration").
 *
 * Rendered from a Server Component (as the join-us layout does) it is always text/javascript.
 * Rendered from a Client Component, the type flips to text/plain on the client so React doesn't
 * warn about rendering a script; suppressHydrationWarning covers that difference.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
