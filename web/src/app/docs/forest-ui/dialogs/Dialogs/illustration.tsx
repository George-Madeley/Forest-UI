import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * An app window whose button opens a dialog over it, the dialog's result
 * flowing back to the button.
 */
export default function DialogsGuideIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="132"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="200"
        x="30"
        y="24"
      />
      <rect fill={ink.muted} height="14" width="198" x="31" y="25" />
      {[0, 1, 2].map((index) => (
        <circle
          cx={42 + index * 10}
          cy="32"
          fill={ink.strong}
          key={index}
          r="2.5"
        />
      ))}
      <rect fill={ink.muted} height="6" rx="3" width="96" x="46" y="56" />
      <rect fill={ink.muted} height="6" rx="3" width="72" x="46" y="70" />
      <rect fill={ink.primary} height="20" rx="4" width="56" x="46" y="112" />
      <rect fill={ink.onPrimary} height="4" rx="2" width="32" x="58" y="120" />
      <path
        d="M106 122 C 150 122, 150 96, 172 96"
        fill="none"
        stroke={ink.primary}
        strokeDasharray="4 4"
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="76"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="116"
        x="172"
        y="58"
      />
      <rect fill={ink.strong} height="6" rx="3" width="48" x="186" y="72" />
      <rect fill={ink.muted} height="5" rx="2.5" width="84" x="186" y="88" />
      <rect fill={ink.primary} height="14" rx="4" width="32" x="242" y="110" />
    </ContentsIllustration>
  );
}
