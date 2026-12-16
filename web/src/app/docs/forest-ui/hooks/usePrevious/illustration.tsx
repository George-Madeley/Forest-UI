import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * The previous value, faded, beside the current value it changed into.
 */
export default function UsePreviousIllustration() {
  return (
    <ContentsIllustration>
      <g opacity="0.55">
        <rect
          fill={ink.paper}
          height="64"
          rx="8"
          stroke={ink.line}
          strokeDasharray="5 4"
          strokeWidth="2"
          width="84"
          x="52"
          y="66"
        />
        <rect fill={ink.muted} height="6" rx="3" width="40" x="52" y="50" />
        <rect fill={ink.strong} height="8" rx="4" width="48" x="70" y="94" />
      </g>
      <path
        d="M148 98h26M166 90l8 8-8 8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.primary} height="6" rx="3" width="40" x="184" y="50" />
      <rect
        fill={ink.paper}
        height="64"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="84"
        x="184"
        y="66"
      />
      <rect fill={ink.primary} height="8" rx="4" width="48" x="202" y="94" />
    </ContentsIllustration>
  );
}
