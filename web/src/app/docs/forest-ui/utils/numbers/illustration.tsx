import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A number line with a highlighted range: values outside it are clamped to
 * its ends, and a value inside it is kept. Below, a value formatted with its
 * unit, as `formatBytes` and `formatBitrate` do.
 */
export default function NumbersIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M36 108h248"
        stroke={ink.line}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M104 108h112M104 94v28M216 94v28"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="6"
      />
      {[56, 264].map((cx) => (
        <circle
          cx={cx}
          cy="108"
          fill={ink.paper}
          key={cx}
          r="10"
          stroke={ink.strong}
          strokeDasharray="3 3"
          strokeWidth="2"
        />
      ))}
      <path
        d="M56 92Q78 32 102 92M103.4 82.1L102 92L94.2 85.8M264 92Q242 32 218 92M216.6 82.1L218 92L225.8 85.8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      {[104, 216].map((cx) => (
        <circle cx={cx} cy="108" fill={ink.primary} key={cx} r="11" />
      ))}
      <circle
        cx="160"
        cy="108"
        fill={ink.primarySoft}
        r="10"
        stroke={ink.primary}
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="26"
        rx="13"
        stroke={ink.line}
        strokeWidth="2"
        width="92"
        x="114"
        y="140"
      />
      <rect fill={ink.strong} height="8" rx="2" width="34" x="130" y="149" />
      <rect fill={ink.primary} height="10" rx="2" width="20" x="172" y="148" />
    </ContentsIllustration>
  );
}
