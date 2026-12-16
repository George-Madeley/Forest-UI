import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Two interlocking gears.
 */
export default function UtilsIllustration() {
  return (
    <ContentsIllustration>
      {[
        { cx: 138, cy: 102, r: 32, teeth: 8, fill: ink.primary },
        { cx: 192, cy: 66, r: 20, teeth: 6, fill: ink.strong },
      ].map(({ cx, cy, r, teeth, fill }) => (
        <g key={cx}>
          {Array.from({ length: teeth }, (_, tooth) => (
            <rect
              fill={fill}
              height={r * 0.6}
              key={tooth}
              rx="3"
              transform={`rotate(${(tooth * 360) / teeth} ${cx} ${cy})`}
              width={r * 0.4}
              x={cx - r * 0.2}
              y={cy - r * 1.25}
            />
          ))}
          <circle cx={cx} cy={cy} fill={fill} r={r} />
          <circle cx={cx} cy={cy} fill={ink.paper} r={r * 0.4} />
        </g>
      ))}
    </ContentsIllustration>
  );
}
