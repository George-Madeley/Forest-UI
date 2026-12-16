import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A burst of rapid input ticks on a timeline, then a single call once the
 * input has settled for the delay.
 */
export default function UseDebounceIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M44 112h232M268 106l8 6-8 6"
        fill="none"
        stroke={ink.line}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      {[56, 66, 72, 82, 90, 96, 106, 114].map((x, index) => (
        <path
          d={`M${x} ${index % 2 ? 96 : 90}v32`}
          fill="none"
          key={x}
          stroke={ink.strong}
          strokeLinecap="round"
          strokeWidth="3"
        />
      ))}
      <path
        d="M118 58v16M220 58v16"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <path
        d="M124 66h90"
        fill="none"
        stroke={ink.primary}
        strokeDasharray="4 6"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <circle
        cx="169"
        cy="66"
        fill={ink.paper}
        r="11"
        stroke={ink.primary}
        strokeWidth="2"
      />
      <path
        d="M169 60v6l4 3"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <circle cx="220" cy="112" fill={ink.primarySoft} r="16" />
      <circle cx="220" cy="112" fill={ink.primary} r="9" />
    </ContentsIllustration>
  );
}
