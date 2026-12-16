import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A split button showing the last chosen action, with its menu of actions open. */
export default function ButtonDropdownIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.primary} height="36" rx="8" width="152" x="72" y="32" />
      <path d="M86 44h6l2 3h10v11H86z" fill={ink.onPrimary} />
      <rect fill={ink.onPrimary} height="6" rx="3" width="64" x="114" y="47" />
      <path d="M190 38v24" stroke={ink.onPrimary} strokeWidth="2" />
      <path
        d="M201 47l6 6 6-6"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="74"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="128"
        x="120"
        y="76"
      />
      {[
        "M134 86h6l2 3h10v11h-18z",
        "M135 107h11l5 5v14h-16z",
        "M137 133h12v2h4v3h-20v-3h4zM136 140h14l-1 9h-12z",
      ].map((glyph, index) => (
        <g key={glyph}>
          {index === 0 && (
            <rect
              fill={ink.primarySoft}
              height="22"
              rx="4"
              width="120"
              x="124"
              y="82"
            />
          )}
          <path d={glyph} fill={index === 0 ? ink.primary : ink.strong} />
          <rect
            fill={index === 0 ? ink.primary : ink.muted}
            height="6"
            rx="3"
            width={[64, 52, 72][index]}
            x="162"
            y={90 + index * 23}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
