import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Labels down the left, each beside its field: a text field, a select and a
 * switch.
 */
export default function FieldsIllustration() {
  return (
    <ContentsIllustration>
      {[30, 80].map((y) => (
        <g key={y}>
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="56"
            x="40"
            y={y + 14}
          />
          <rect
            fill={ink.paper}
            height="34"
            rx="6"
            stroke={y === 30 ? ink.primary : ink.line}
            strokeWidth="2"
            width="160"
            x="120"
            y={y}
          />
        </g>
      ))}
      <rect fill={ink.strong} height="6" rx="3" width="88" x="132" y="44" />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="132" y="94" />
      <path
        d="M256 93l6 6 6-6"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <rect fill={ink.strong} height="6" rx="3" width="56" x="40" y="141" />
      <rect
        fill={ink.primarySoft}
        height="16"
        rx="8"
        width="36"
        x="120"
        y="136"
      />
      <circle cx="146" cy="144" fill={ink.primary} r="10" />
    </ContentsIllustration>
  );
}
