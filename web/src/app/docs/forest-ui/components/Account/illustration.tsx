import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** An app bar with the signed-in user's avatar and its open account menu. */
export default function AccountIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="36"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="216"
        x="52"
        y="32"
      />
      <rect fill={ink.primary} height="12" rx="3" width="12" x="66" y="44" />
      <rect fill={ink.strong} height="6" rx="3" width="56" x="86" y="47" />
      <circle cx="248" cy="50" fill={ink.primary} r="11" />
      <circle cx="248" cy="46.5" fill={ink.onPrimary} r="3.5" />
      <path d="M241.5 57a6.5 6.5 0 0 1 13 0z" fill={ink.onPrimary} />
      <rect
        fill={ink.paper}
        height="78"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="120"
        x="148"
        y="74"
      />
      <circle cx="168" cy="94" fill={ink.primarySoft} r="10" />
      <circle cx="168" cy="91" fill={ink.primary} r="3" />
      <path d="M162.5 100a5.5 5.5 0 0 1 11 0z" fill={ink.primary} />
      <rect fill={ink.strong} height="6" rx="3" width="56" x="186" y="86" />
      <rect fill={ink.muted} height="6" rx="3" width="72" x="186" y="96" />
      <path d="M148 112h120" stroke={ink.line} strokeWidth="2" />
      {[0, 1].map((index) => (
        <g key={index}>
          <rect
            fill={ink.strong}
            height="8"
            rx="2"
            width="8"
            x="162"
            y={120 + index * 16}
          />
          <rect
            fill={index === 1 ? ink.primary : ink.muted}
            height="6"
            rx="3"
            width={index === 1 ? 44 : 64}
            x="178"
            y={121 + index * 16}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
