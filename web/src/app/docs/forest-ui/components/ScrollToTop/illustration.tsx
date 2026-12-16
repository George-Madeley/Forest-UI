import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A page scrolled down, its scrollbar thumb low, and a round up-arrow button
 * in the bottom right corner.
 */
export default function ScrollToTopIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="132"
        rx="12"
        stroke={ink.line}
        strokeWidth="2"
        width="184"
        x="68"
        y="24"
      />
      <rect fill={ink.strong} height="8" rx="4" width="96" x="88" y="44" />
      <rect fill={ink.muted} height="8" rx="4" width="128" x="88" y="64" />
      <rect fill={ink.muted} height="8" rx="4" width="112" x="88" y="80" />
      <rect fill={ink.muted} height="8" rx="4" width="124" x="88" y="96" />
      <rect fill={ink.muted} height="8" rx="4" width="88" x="88" y="112" />
      <rect fill={ink.muted} height="116" rx="3" width="6" x="236" y="32" />
      <rect fill={ink.strong} height="32" rx="3" width="6" x="236" y="112" />
      <circle cx="206" cy="124" fill={ink.primary} r="18" />
      <path
        d="M206 133v-18M198 122l8-8 8 8"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
