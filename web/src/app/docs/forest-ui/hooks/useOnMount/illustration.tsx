import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A component appearing, with a single spark marking the one run on mount.
 */
export default function UseOnMountIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill="none"
        height="64"
        rx="8"
        stroke={ink.muted}
        strokeDasharray="5 5"
        strokeWidth="2"
        width="120"
        x="80"
        y="76"
      />
      <rect
        fill={ink.paper}
        height="64"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="120"
        x="100"
        y="60"
      />
      <rect fill={ink.strong} height="8" rx="4" width="56" x="114" y="76" />
      <rect fill={ink.muted} height="6" rx="3" width="88" x="114" y="94" />
      <rect fill={ink.muted} height="6" rx="3" width="64" x="114" y="106" />
      <path
        d="M224 32c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z"
        fill={ink.primary}
      />
      <circle cx="254" cy="74" fill={ink.primary} r="4" />
      <circle cx="198" cy="40" fill={ink.primary} r="3" />
    </ContentsIllustration>
  );
}
