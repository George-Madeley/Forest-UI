import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Two equal objects from successive renders resolving to the one kept.
 */
export default function UseStableValueIllustration() {
  return (
    <ContentsIllustration>
      {[52, 108].map((y) => (
        <g key={y} opacity="0.55">
          <rect
            fill={ink.paper}
            height="40"
            rx="8"
            stroke={ink.line}
            strokeDasharray="5 4"
            strokeWidth="2"
            width="84"
            x="52"
            y={y}
          />
          <rect
            fill={ink.strong}
            height="8"
            rx="4"
            width="48"
            x="70"
            y={y + 16}
          />
        </g>
      ))}
      <path
        d="M148 72l26 18M148 128l26-18M166 82l8 8-8 8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="56"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="84"
        x="184"
        y="62"
      />
      <rect fill={ink.primary} height="8" rx="4" width="48" x="202" y="86" />
    </ContentsIllustration>
  );
}
