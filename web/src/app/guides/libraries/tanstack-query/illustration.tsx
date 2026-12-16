import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A data store circled by refresh arrows, feeding cached cards.
 */
export default function LibrariesTanstackQueryIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M110 54a56 56 0 0 1 100 0"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path
        d="M204 38l7 17-18 2"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path
        d="M210 126a56 56 0 0 1-100 0"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path
        d="M116 142l-7-17 18-2"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path
        d="M136 66v48c0 7 11 12 24 12s24-5 24-12V66"
        fill={ink.paper}
        stroke={ink.line}
        strokeWidth="2"
      />
      <ellipse
        cx="160"
        cy="66"
        fill={ink.primarySoft}
        rx="24"
        ry="10"
        stroke={ink.primary}
        strokeWidth="2"
      />
      <path
        d="M136 90c0 7 11 12 24 12s24-5 24-12"
        fill="none"
        stroke={ink.line}
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="56"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="24"
        y="62"
      />
      <rect fill={ink.strong} height="6" rx="3" width="44" x="34" y="74" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="34" y="88" />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="34" y="100" />
      <rect
        fill={ink.paper}
        height="56"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="232"
        y="62"
      />
      <rect fill={ink.strong} height="6" rx="3" width="44" x="242" y="74" />
      <rect fill={ink.muted} height="6" rx="3" width="30" x="242" y="88" />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="242" y="100" />
    </ContentsIllustration>
  );
}
