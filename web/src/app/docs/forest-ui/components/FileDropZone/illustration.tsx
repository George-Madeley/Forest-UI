import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A dashed tile with a document dropping into it.
 */
export default function FileDropZoneIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.primarySoft}
        height="96"
        rx="10"
        stroke={ink.primary}
        strokeDasharray="8 6"
        strokeWidth="2"
        width="200"
        x="60"
        y="70"
      />
      <rect fill={ink.muted} height="5" rx="2.5" width="96" x="112" y="132" />
      <rect fill={ink.primary} height="14" rx="4" width="56" x="132" y="144" />
      <path
        d="M160 94 v20 m-8 -8 l8 8 l8 -8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <g transform="rotate(10 160 40)">
        <path
          d="M142 14 h26 l12 12 v40 h-38 z"
          fill={ink.paper}
          stroke={ink.line}
          strokeWidth="2"
        />
        <path
          d="M168 14 v12 h12"
          fill="none"
          stroke={ink.line}
          strokeWidth="2"
        />
        <rect fill={ink.muted} height="4" rx="2" width="22" x="149" y="36" />
        <rect fill={ink.muted} height="4" rx="2" width="18" x="149" y="45" />
        <rect fill={ink.muted} height="4" rx="2" width="20" x="149" y="54" />
      </g>
    </ContentsIllustration>
  );
}
