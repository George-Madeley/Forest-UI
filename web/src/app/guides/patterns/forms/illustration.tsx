import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A form with labelled fields, one flagged with an error, and a save button.
 */
export default function FormsIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="148"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="200"
        x="60"
        y="16"
      />
      {[
        { y: 30, color: ink.line, label: 44 },
        { y: 70, color: ink.error, label: 36 },
      ].map(({ y, color, label }) => (
        <g key={y}>
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width={label}
            x="76"
            y={y + 9}
          />
          <circle cx={84 + label} cy={y + 12} fill={ink.primarySoft} r="5" />
          <rect
            fill={ink.paper}
            height="24"
            rx="6"
            stroke={color}
            strokeWidth="2"
            width="104"
            x="140"
            y={y}
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="56"
            x="150"
            y={y + 9}
          />
        </g>
      ))}
      <rect fill={ink.error} height="4" rx="2" width="64" x="140" y="99" />
      <rect fill={ink.strong} height="6" rx="3" width="40" x="76" y="117" />
      <rect fill={ink.primary} height="18" rx="9" width="32" x="140" y="111" />
      <circle cx="163" cy="120" fill={ink.onPrimary} r="6" />
      <rect fill={ink.primary} height="22" rx="6" width="64" x="180" y="134" />
      <rect fill={ink.onPrimary} height="6" rx="3" width="32" x="196" y="142" />
    </ContentsIllustration>
  );
}
