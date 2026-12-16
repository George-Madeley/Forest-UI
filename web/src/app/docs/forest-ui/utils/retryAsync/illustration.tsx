import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A retry loop: two failed attempts followed by a successful one.
 */
export default function RetryAsyncIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M118 90a26 26 0 1 1-13-22.5"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M112 71.5l-11 1 6-11z"
        fill={ink.primary}
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      {[0, 1, 2].map((index) => (
        <circle
          cx={84 + index * 8}
          cy="90"
          fill={ink.strong}
          key={index}
          r="3"
        />
      ))}
      <path
        d="M175 90h14M219 90h14"
        fill="none"
        stroke={ink.line}
        strokeDasharray="3 4"
        strokeLinecap="round"
        strokeWidth="2"
      />
      {[ink.error, ink.error, ink.success].map((fill, index) => (
        <circle cx={160 + index * 44} cy="90" fill={fill} key={index} r="15" />
      ))}
      <path
        d="M155 85l10 10m0-10-10 10M199 85l10 10m0-10-10 10M241 90l5 5 9-10"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
