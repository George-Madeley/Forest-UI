import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** The same button in a wide frame, with its label, and in a narrow one, as an icon. */
export default function ResponsiveButtonIllustration() {
  return (
    <ContentsIllustration>
      {[
        { width: 152, x: 40 },
        { width: 72, x: 208 },
      ].map(({ width, x }) => (
        <g key={x}>
          <rect
            fill={ink.paper}
            height="96"
            rx="10"
            stroke={ink.line}
            strokeWidth="2"
            width={width}
            x={x}
            y="48"
          />
          <path
            d={`M${x + 1} 66h${width - 2}`}
            stroke={ink.line}
            strokeWidth="2"
          />
          {[0, 1, 2].map((index) => (
            <circle
              cx={x + 10 + index * 8}
              cy="57"
              fill={ink.muted}
              key={index}
              r="2.5"
            />
          ))}
          <path
            d={`M${x + 4} 36h${width - 8}M${x + 8} 32l-4 4 4 4M${x + width - 8} 32l4 4-4 4`}
            fill="none"
            stroke={ink.strong}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
        </g>
      ))}
      <rect fill={ink.primary} height="32" rx="8" width="104" x="64" y="90" />
      <path
        d="M78 106h14M86 100l6 6-6 6"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.onPrimary} height="6" rx="3" width="56" x="100" y="103" />
      <circle cx="244" cy="106" fill={ink.primary} r="18" />
      <path
        d="M236 106h14M244 100l6 6-6 6"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
