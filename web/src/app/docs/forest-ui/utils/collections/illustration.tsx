import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A mixed grid of entries transformed into grouped rows.
 */
export default function CollectionsIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="96"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="96"
        x="48"
        y="42"
      />
      {[0, 1, 2, 2, 0, 1, 1, 2, 0].map((kind, index) => (
        <rect
          fill={[ink.primary, ink.primarySoft, ink.strong][kind]}
          height="20"
          key={index}
          rx="4"
          width="20"
          x={62 + (index % 3) * 24}
          y={56 + Math.floor(index / 3) * 24}
        />
      ))}
      <path
        d="M152 90h28M172 82l8 8-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      {[ink.primary, ink.primarySoft, ink.strong].map((fill, row) => (
        <g key={row}>
          <rect
            fill={ink.paper}
            height="28"
            rx="8"
            stroke={ink.line}
            strokeWidth="2"
            width="84"
            x="188"
            y={44 + row * 32}
          />
          {[0, 1, 2].map((column) => (
            <rect
              fill={fill}
              height="16"
              key={column}
              rx="4"
              width="20"
              x={196 + column * 24}
              y={50 + row * 32}
            />
          ))}
        </g>
      ))}
    </ContentsIllustration>
  );
}
