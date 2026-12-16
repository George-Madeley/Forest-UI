import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A component's code on the left, and the elements made from it on the right.
 */
export default function ComponentsIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="120"
        x="28"
        y="34"
      />
      <path
        d="M48 54l-8 8 8 8M128 54l8 8-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.strong} height="8" rx="4" width="56" x="60" y="58" />
      <rect fill={ink.muted} height="8" rx="4" width="72" x="44" y="86" />
      <rect fill={ink.muted} height="8" rx="4" width="56" x="56" y="102" />
      <rect fill={ink.muted} height="8" rx="4" width="64" x="44" y="118" />
      <path
        d="M158 90h30m-8-8 8 8-8 8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      {[30, 74, 118].map((y, index) => (
        <g key={y}>
          <rect
            fill={ink.paper}
            height="34"
            rx="8"
            stroke={index === 1 ? ink.primary : ink.line}
            strokeWidth="2"
            width="92"
            x="200"
            y={y}
          />
          <circle
            cx="218"
            cy={y + 17}
            fill={index === 1 ? ink.primary : ink.primarySoft}
            r="8"
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="44"
            x="234"
            y={y + 10}
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="30"
            x="234"
            y={y + 20}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
