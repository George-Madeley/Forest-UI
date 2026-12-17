import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * An alert with a tinted background and an outline.
 */
export default function AlertVariantsIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.primarySoft}
        height="56"
        rx="10"
        stroke={ink.primary}
        strokeWidth="2"
        width="200"
        x="70"
        y="62"
      />
      <circle cx="98" cy="90" fill={ink.primary} r="10" />
      <rect fill={ink.strong} height="6" rx="3" width="110" x="120" y="80" />
      <rect fill={ink.muted} height="6" rx="3" width="80" x="120" y="94" />
    </ContentsIllustration>
  );
}
