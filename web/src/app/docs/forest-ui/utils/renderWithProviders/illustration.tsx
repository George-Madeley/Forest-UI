import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A component nested in the theme and router providers, with a passing check.
 */
export default function RenderWithProvidersIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.primarySoft}
        height="112"
        rx="10"
        stroke={ink.primary}
        strokeWidth="2"
        width="176"
        x="52"
        y="34"
      />
      <rect
        fill={ink.paper}
        height="76"
        rx="8"
        stroke={ink.line}
        strokeDasharray="4 4"
        strokeWidth="2"
        width="140"
        x="70"
        y="58"
      />
      <rect fill={ink.strong} height="6" rx="3" width="44" x="64" y="44" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="82" y="68" />
      <rect
        fill={ink.paper}
        height="30"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="96"
        x="92"
        y="88"
      />
      <rect fill={ink.primary} height="6" rx="3" width="56" x="112" y="100" />
      <circle cx="262" cy="90" fill={ink.success} r="16" />
      <path
        d="M254 90l5 5 10-11"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
