import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Three report cards, an error, a loading and a success card, each with a
 * coloured header holding its avatar.
 */
export default function ReportCardsIllustration() {
  return (
    <ContentsIllustration>
      {[
        { x: 28, color: ink.error },
        { x: 120, color: ink.primary },
        { x: 212, color: ink.success },
      ].map(({ x, color }) => (
        <g key={x}>
          <rect
            fill={ink.paper}
            height="132"
            rx="8"
            stroke={ink.line}
            strokeWidth="2"
            width="80"
            x={x}
            y="24"
          />
          <path
            d={`M${x + 8} 24h64a8 8 0 0 1 8 8v40H${x}V32a8 8 0 0 1 8-8z`}
            fill={color}
          />
          <circle
            cx={x + 40}
            cy="48"
            fill={ink.onPrimary}
            opacity="0.25"
            r="14"
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="44"
            x={x + 18}
            y="92"
          />
          <rect
            fill={ink.muted}
            height="4"
            rx="2"
            width="56"
            x={x + 12}
            y="106"
          />
          <rect
            fill={ink.muted}
            height="4"
            rx="2"
            width="40"
            x={x + 20}
            y="116"
          />
          <rect fill={color} height="10" rx="3" width="32" x={x + 24} y="134" />
        </g>
      ))}
      <path
        d="M62 42l12 12M74 42l-12 12"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M160 36a12 12 0 0 1 12 12"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M245 48l6 6 10-10"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
