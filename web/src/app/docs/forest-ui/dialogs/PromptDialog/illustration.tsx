import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A dialog with a question over a text field holding a cursor, and Cancel and
 * OK buttons.
 */
export default function PromptDialogIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="176"
        x="72"
        y="34"
      />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="90" y="50" />
      <rect fill={ink.muted} height="5" rx="2.5" width="104" x="90" y="68" />
      <rect fill={ink.strong} height="5" rx="2.5" width="48" x="90" y="86" />
      <rect fill={ink.primary} height="12" rx="1" width="2" x="142" y="82.5" />
      <rect fill={ink.primary} height="2" rx="1" width="140" x="90" y="98" />
      <rect fill={ink.primary} height="4" rx="2" width="28" x="150" y="124" />
      <rect fill={ink.primary} height="4" rx="2" width="16" x="206" y="124" />
    </ContentsIllustration>
  );
}
