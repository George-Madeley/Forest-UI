import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Three fields, two marked by a bar beside them: one changed, one wrong. */
export default function GutterIllustration() {
  return (
    <ContentsIllustration>
      {([ink.strong, null, ink.error] as const).map((bar, index) => (
        <g key={index}>
          {bar && (
            <rect
              fill={bar}
              height="30"
              rx="2"
              width="4"
              x="60"
              y={26 + index * 44}
            />
          )}
          <rect
            fill={ink.muted}
            height="5"
            rx="2.5"
            width="40"
            x="72"
            y={38 + index * 44}
          />
          <rect
            fill={ink.paper}
            height="22"
            rx="5"
            stroke={bar === ink.error ? ink.error : ink.line}
            strokeWidth="2"
            width="120"
            x="124"
            y={30 + index * 44}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
