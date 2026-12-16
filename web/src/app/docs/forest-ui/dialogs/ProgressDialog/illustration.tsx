import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A dialog with a half-filled progress bar and a Cancel button.
 */
export default function ProgressDialogIllustration() {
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
      <rect fill={ink.muted} height="5" rx="2.5" width="120" x="90" y="70" />
      <rect fill={ink.muted} height="8" rx="4" width="112" x="90" y="90" />
      <rect fill={ink.primary} height="8" rx="4" width="56" x="90" y="90" />
      <rect fill={ink.strong} height="5" rx="2.5" width="18" x="212" y="91.5" />
      <rect
        fill="none"
        height="16"
        rx="4"
        stroke={ink.primary}
        strokeWidth="2"
        width="44"
        x="186"
        y="114"
      />
      <rect fill={ink.primary} height="4" rx="2" width="24" x="196" y="120" />
    </ContentsIllustration>
  );
}
