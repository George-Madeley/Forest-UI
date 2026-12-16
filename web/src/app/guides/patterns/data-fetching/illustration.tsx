import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A device answering a browser's requests, refreshed on a loop.
 */
export default function DataFetchingIllustration() {
  return (
    <ContentsIllustration>
      {[40, 74, 108].map((y) => (
        <g key={y}>
          <rect
            fill={ink.paper}
            height="28"
            rx="6"
            stroke={ink.line}
            strokeWidth="2"
            width="76"
            x="28"
            y={y}
          />
          <circle cx="42" cy={y + 14} fill={ink.success} r="4" />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="40"
            x="54"
            y={y + 11}
          />
        </g>
      ))}
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="100"
        x="196"
        y="34"
      />
      <path d="M196 52h100" stroke={ink.line} strokeWidth="2" />
      <circle cx="208" cy="43" fill={ink.muted} r="3" />
      <circle cx="218" cy="43" fill={ink.muted} r="3" />
      <rect fill={ink.strong} height="8" rx="4" width="56" x="210" y="66" />
      <rect
        fill={ink.primarySoft}
        height="30"
        rx="6"
        width="72"
        x="210"
        y="82"
      />
      <rect fill={ink.primary} height="6" rx="3" width="40" x="218" y="94" />
      <rect fill={ink.muted} height="6" rx="3" width="48" x="210" y="124" />
      <circle
        cx="150"
        cy="90"
        fill="none"
        r="22"
        stroke={ink.primary}
        strokeDasharray="100 38"
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path
        d="M141 61l7 7-7 7"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path
        d="M108 60h20M172 120h20"
        stroke={ink.strong}
        strokeDasharray="4 4"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
