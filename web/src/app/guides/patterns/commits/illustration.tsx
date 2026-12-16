import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A branch of commits merging into the main line, which ends in a release
 * tag.
 */
export default function CommitsIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M24 110h220M84 110c0-40 20-50 50-50h40c30 0 40 10 40 50"
        fill="none"
        stroke={ink.line}
        strokeWidth="4"
      />
      {[44, 84, 244].map((x) => (
        <circle
          cx={x}
          cy="110"
          fill={ink.paper}
          key={x}
          r="9"
          stroke={ink.strong}
          strokeWidth="3"
        />
      ))}
      {[124, 174].map((x) => (
        <circle
          cx={x}
          cy="60"
          fill={ink.paper}
          key={x}
          r="9"
          stroke={ink.primary}
          strokeWidth="3"
        />
      ))}
      <circle cx="214" cy="110" fill={ink.primary} r="10" />
      <rect fill={ink.muted} height="6" rx="3" width="48" x="100" y="28" />
      <rect fill={ink.primary} height="6" rx="3" width="30" x="100" y="38" />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="150" y="28" />
      <path
        d="M256 96h34l12 14-12 14h-34z"
        fill={ink.primary}
        strokeLinejoin="round"
      />
      <circle cx="294" cy="110" fill={ink.onPrimary} r="3" />
      <rect fill={ink.onPrimary} height="6" rx="3" width="22" x="262" y="107" />
      <rect fill={ink.muted} height="6" rx="3" width="120" x="44" y="140" />
      <rect fill={ink.strong} height="6" rx="3" width="80" x="44" y="152" />
    </ContentsIllustration>
  );
}
