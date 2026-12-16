import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A stream of items, broken once and reopened by a retry loop.
 */
export default function RetryStreamIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M40 90h86M176 90h104"
        fill="none"
        stroke={ink.line}
        strokeLinecap="round"
        strokeWidth="3"
      />
      {[56, 84, 112, 192, 220, 248].map((cx) => (
        <circle cx={cx} cy="90" fill={ink.primary} key={cx} r="7" />
      ))}
      <circle cx="140" cy="90" fill={ink.error} r="9" />
      <path
        d="M136 86l8 8m0-8-8 8"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <path
        d="M140 76c0-26 36-26 36 0"
        fill="none"
        stroke={ink.strong}
        strokeDasharray="4 4"
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <path
        d="M170 70l6 8 7-7"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </ContentsIllustration>
  );
}
