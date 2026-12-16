import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A dashboard built from shared parts, with one more part slotting in.
 */
export default function ForestUiIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="132"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="200"
        x="30"
        y="24"
      />
      <path
        d="M31 34a9 9 0 0 1 9-9h180a9 9 0 0 1 9 9v11H31z"
        fill={ink.primary}
      />
      <rect fill={ink.onPrimary} height="6" rx="3" width="40" x="58" y="32" />
      <rect
        fill={ink.onPrimary}
        height="10"
        opacity="0.8"
        rx="2"
        width="10"
        x="40"
        y="30"
      />
      <path d="M31 45h44v110H40a9 9 0 0 1-9-9z" fill={ink.muted} />
      <rect fill={ink.primary} height="6" rx="3" width="28" x="39" y="58" />
      <rect fill={ink.strong} height="6" rx="3" width="24" x="39" y="72" />
      <rect fill={ink.strong} height="6" rx="3" width="28" x="39" y="86" />
      <rect fill={ink.strong} height="6" rx="3" width="20" x="39" y="100" />
      <rect fill={ink.strong} height="8" rx="4" width="60" x="86" y="56" />
      <rect
        fill={ink.paper}
        height="40"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="62"
        x="86"
        y="74"
      />
      <circle cx="100" cy="88" fill={ink.success} r="5" />
      <rect fill={ink.muted} height="6" rx="3" width="34" x="94" y="100" />
      <rect
        fill={ink.paper}
        height="40"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="62"
        x="156"
        y="74"
      />
      <circle cx="170" cy="88" fill={ink.warning} r="5" />
      <rect fill={ink.muted} height="6" rx="3" width="34" x="164" y="100" />
      <rect
        fill="none"
        height="30"
        rx="6"
        stroke={ink.primary}
        strokeDasharray="4 4"
        strokeWidth="2"
        width="132"
        x="86"
        y="120"
      />
      <path
        d="M246 96h14a8 8 0 1 1 16 0h14v14a8 8 0 1 1 0 16v14h-44v-14a8 8 0 1 0 0-16z"
        fill={ink.primary}
      />
      <path
        d="M240 132c-10 4-18 6-26 4"
        fill="none"
        stroke={ink.primary}
        strokeDasharray="3 4"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
