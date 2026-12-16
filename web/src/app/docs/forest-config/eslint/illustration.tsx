import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A code file with a flagged line and a warning badge.
 */
export default function EslintIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="128"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="200"
        x="60"
        y="26"
      />
      <rect fill={ink.muted} height="8" rx="4" width="110" x="80" y="48" />
      <rect fill={ink.muted} height="8" rx="4" width="80" x="96" y="68" />
      <rect fill={ink.strong} height="8" rx="4" width="96" x="96" y="88" />
      <path
        d="M96 102c6 4 12-4 18 0s12 4 18 0 12-4 18 0 12 4 18 0 12-4 18 0"
        fill="none"
        stroke={ink.error}
        strokeWidth="2"
      />
      <rect fill={ink.muted} height="8" rx="4" width="120" x="80" y="116" />
      <circle cx="232" cy="92" fill={ink.warning} r="14" />
      <path
        d="M232 84v9M232 99v1"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
