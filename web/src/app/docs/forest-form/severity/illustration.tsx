import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Four fields with helper texts, one in each severity's colour. */
export default function SeverityIllustration() {
  return (
    <ContentsIllustration>
      {([ink.error, ink.warning, ink.info, ink.success] as const).map(
        (color, index) => (
          <g key={color}>
            <rect
              fill={ink.paper}
              height="22"
              rx="5"
              stroke={color}
              strokeWidth="2"
              width="180"
              x="70"
              y={18 + index * 38}
            />
            <rect
              fill={ink.strong}
              height="5"
              rx="2.5"
              width="64"
              x="80"
              y={27 + index * 38}
            />
            <rect
              fill={color}
              height="4"
              rx="2"
              width="96"
              x="74"
              y={45 + index * 38}
            />
          </g>
        )
      )}
    </ContentsIllustration>
  );
}
