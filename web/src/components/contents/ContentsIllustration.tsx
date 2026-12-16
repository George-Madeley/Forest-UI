import { PropsWithChildren } from "react";

/**
 * Colours for illustrations, as theme CSS variables so they follow the light
 * and dark schemes.
 */
export const ink = {
  /** Brand accent: active states, key shapes. */
  primary: "var(--mui-palette-primary-main)",
  /** Tinted fill behind or inside primary shapes. */
  primarySoft: "rgba(var(--mui-palette-primary-mainChannel) / 0.18)",
  /** Text and icons on primary fills. */
  onPrimary: "var(--mui-palette-primary-contrastText)",
  /** Surfaces: cards, fields, windows. */
  paper: "var(--mui-palette-background-paper)",
  /** Outlines of surfaces. */
  line: "var(--mui-palette-divider)",
  /** Placeholder text bars and secondary glyphs. */
  muted: "rgba(var(--mui-palette-text-primaryChannel) / 0.14)",
  /** Strong text bars and glyphs. */
  strong: "rgba(var(--mui-palette-text-primaryChannel) / 0.55)",
  success: "var(--mui-palette-success-main)",
  warning: "var(--mui-palette-warning-main)",
  error: "var(--mui-palette-error-main)",
  info: "var(--mui-palette-info-main)",
} as const;

/**
 * Frame of every contents-card illustration: a 320 × 180 canvas, decorative
 * only, so hidden from assistive technology.
 */
export default function ContentsIllustration({ children }: PropsWithChildren) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      viewBox="0 0 320 180"
      width="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}
