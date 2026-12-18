import type { ReactNode } from "react";

/**
 * The join-us page's glyphs, taken from the design's SVG sprite. They live here rather than in
 * the UI kit's Icon because this site's root layout doesn't load the kit's CSS, and the design
 * draws them with its own stroke widths. All are decorative (aria-hidden).
 */
function Glyph({ size, children }: { size: number; children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function IconCheck({ size = 18 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path d="M5 12.5l4.2 4.2L19 7" {...stroke} strokeWidth={2.4} />
    </Glyph>
  );
}

export function IconFamily({ size = 24 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <g {...stroke} strokeLinejoin={undefined} strokeWidth={2}>
        <circle cx="8" cy="7" r="2.6" />
        <circle cx="16.5" cy="10" r="2" />
        <path d="M3.5 19.5c.4-3.6 2.2-6 4.5-6s4.1 2.4 4.5 6M13.5 19.5c.3-2.6 1.4-4.3 3-4.3s2.7 1.7 3 4.3" />
      </g>
    </Glyph>
  );
}

export function IconChat({ size = 24 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path
        d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3.5V16H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"
        {...stroke}
        strokeLinecap={undefined}
        strokeWidth={2}
      />
    </Glyph>
  );
}

export function IconTeam({ size = 24 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <g {...stroke} strokeLinejoin={undefined} strokeWidth={2}>
        <circle cx="9" cy="8" r="3.2" />
        <circle cx="17" cy="9.5" r="2.4" />
        <path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M15 14.6c2.6-.4 4.8 1 5.5 4" />
      </g>
    </Glyph>
  );
}

export function IconLeft({ size = 22 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path d="M14.5 6l-6 6 6 6" {...stroke} strokeWidth={2.2} />
    </Glyph>
  );
}

export function IconRight({ size = 22 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path d="M9.5 6l6 6-6 6" {...stroke} strokeWidth={2.2} />
    </Glyph>
  );
}

export function IconTelegram({ size = 20 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path
        fill="currentColor"
        d="M21.4 3.6 2.9 10.7c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5ZM17.6 7.4l-8.7 7.9-.3 3.4-1.6-5.1 10.2-6.4c.5-.3.9-.1.4.2Z"
      />
    </Glyph>
  );
}

export function IconWhatsapp({ size = 20 }: { size?: number }) {
  return (
    <Glyph size={size}>
      <path
        fill="currentColor"
        d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1 2.7.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
      />
    </Glyph>
  );
}
