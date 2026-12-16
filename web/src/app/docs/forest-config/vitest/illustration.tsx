import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A test file with passing checks.
 */
export default function VitestIllustration() {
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
      <circle cx="90" cy="56" fill={ink.success} r="9" />
      <circle cx="90" cy="90" fill={ink.success} r="9" />
      <circle cx="90" cy="124" fill={ink.success} r="9" />
      <path
        d="M85 56l4 4 6-7M85 90l4 4 6-7M85 124l4 4 6-7"
        fill="none"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <rect fill={ink.strong} height="8" rx="4" width="110" x="110" y="52" />
      <rect fill={ink.muted} height="8" rx="4" width="90" x="110" y="86" />
      <rect fill={ink.muted} height="8" rx="4" width="124" x="110" y="120" />
    </ContentsIllustration>
  );
}
