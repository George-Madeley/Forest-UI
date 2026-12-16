import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Three outlined fields, each with a label: one with text and a caret, one
 * with chips and one with a row of single-character boxes.
 */
export default function FieldsIllustration() {
  return (
    <ContentsIllustration>
      {[30, 80, 130].map((y) => (
        <g key={y}>
          <rect
            fill={ink.paper}
            height="34"
            rx="6"
            stroke={y === 30 ? ink.primary : ink.line}
            strokeWidth="2"
            width="220"
            x="50"
            y={y}
          />
          <rect fill={ink.paper} height="6" width="44" x="60" y={y - 3} />
          <rect
            fill={y === 30 ? ink.primary : ink.strong}
            height="4"
            rx="2"
            width="36"
            x="64"
            y={y - 2}
          />
        </g>
      ))}
      <rect fill={ink.strong} height="6" rx="3" width="96" x="64" y="44" />
      <rect fill={ink.primary} height="16" width="2" x="166" y="39" />
      {[64, 124, 184].map((x) => (
        <rect
          fill={ink.primarySoft}
          height="18"
          key={x}
          rx="9"
          width="52"
          x={x}
          y="88"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <rect
          fill={index < 3 ? ink.muted : ink.paper}
          height="20"
          key={index}
          rx="4"
          stroke={ink.line}
          strokeWidth="1.5"
          width="26"
          x={64 + index * 33}
          y="137"
        />
      ))}
    </ContentsIllustration>
  );
}
