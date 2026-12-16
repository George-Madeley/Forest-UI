import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A dialog asking a question, with Cancel and a red OK button.
 */
export default function ConfirmDialogIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="104"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="176"
        x="72"
        y="38"
      />
      <rect fill={ink.strong} height="6" rx="3" width="72" x="90" y="54" />
      <rect fill={ink.muted} height="5" rx="2.5" width="136" x="90" y="74" />
      <rect fill={ink.muted} height="5" rx="2.5" width="84" x="90" y="86" />
      <rect fill={ink.primary} height="4" rx="2" width="28" x="146" y="120" />
      <rect fill={ink.error} height="18" rx="4" width="44" x="186" y="113" />
      <rect fill={ink.onPrimary} height="4" rx="2" width="24" x="196" y="120" />
    </ContentsIllustration>
  );
}
