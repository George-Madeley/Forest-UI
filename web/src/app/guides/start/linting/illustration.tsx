import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Messy lines of code tidied into aligned ones, passing the check.
 */
export default function LintingIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="100"
        x="24"
        y="34"
      />
      <rect fill={ink.muted} height="8" rx="4" width="56" x="44" y="52" />
      <rect fill={ink.muted} height="8" rx="4" width="40" x="36" y="70" />
      <rect fill={ink.muted} height="8" rx="4" width="64" x="52" y="88" />
      <rect
        fill={ink.error}
        height="8"
        opacity="0.6"
        rx="4"
        width="30"
        x="40"
        y="106"
      />
      <rect fill={ink.muted} height="8" rx="4" width="48" x="58" y="124" />
      <path
        d="M136 90h40m-10-10 10 10-10 10"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="100"
        x="190"
        y="34"
      />
      <rect fill={ink.strong} height="8" rx="4" width="56" x="206" y="52" />
      <rect fill={ink.muted} height="8" rx="4" width="44" x="218" y="70" />
      <rect fill={ink.muted} height="8" rx="4" width="56" x="218" y="88" />
      <rect fill={ink.muted} height="8" rx="4" width="36" x="218" y="106" />
      <rect fill={ink.strong} height="8" rx="4" width="24" x="206" y="124" />
      <circle cx="286" cy="138" fill={ink.success} r="16" />
      <path
        d="M278 138l6 6 10-12"
        fill="none"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
