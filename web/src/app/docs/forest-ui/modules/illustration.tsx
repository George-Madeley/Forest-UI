import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Building blocks stacked and connected together.
 */
export default function ModulesIllustration() {
  return (
    <ContentsIllustration>
      {[
        { x: 70, y: 112, fill: ink.paper, stroke: ink.line },
        { x: 162, y: 112, fill: ink.primarySoft, stroke: ink.primary },
        { x: 116, y: 78, fill: ink.primary, stroke: ink.primary },
        { x: 116, y: 44, fill: ink.paper, stroke: ink.primary },
      ].map(({ x, y, fill, stroke }, index) => (
        <g key={index}>
          {[0, 1].map((stud) => (
            <rect
              fill={fill}
              height="8"
              key={stud}
              rx="2"
              stroke={stroke}
              strokeWidth="2"
              width="16"
              x={x + 18 + stud * 36}
              y={y - 6}
            />
          ))}
          <rect
            fill={fill}
            height="30"
            rx="6"
            stroke={stroke}
            strokeWidth="2"
            width="88"
            x={x}
            y={y}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
