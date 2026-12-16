import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A dialog with an info badge, two lines of text and a single OK button.
 */
export default function AlertDialogIllustration() {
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
      <circle cx="96" cy="60" fill={ink.info} r="9" />
      <rect fill={ink.paper} height="8" rx="1" width="3" x="94.5" y="59" />
      <circle cx="96" cy="55.5" fill={ink.paper} r="1.75" />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="112" y="57" />
      <rect fill={ink.muted} height="5" rx="2.5" width="136" x="88" y="82" />
      <rect fill={ink.muted} height="5" rx="2.5" width="96" x="88" y="94" />
      <rect
        fill="none"
        height="16"
        rx="4"
        stroke={ink.primary}
        strokeWidth="2"
        width="36"
        x="196"
        y="114"
      />
      <rect fill={ink.primary} height="4" rx="2" width="16" x="206" y="120" />
    </ContentsIllustration>
  );
}
