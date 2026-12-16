import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Pip positions on the five face of the die. */
const pips = [
  [64, 66],
  [96, 66],
  [80, 82],
  [64, 98],
  [96, 98],
];

/** Lengths of the UUID's five hex groups. */
const groups = [24, 12, 12, 12, 36];

/**
 * A die beside a UUID: five groups of digits separated by dashes.
 */
export default function RandomIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.primarySoft}
        height="64"
        rx="14"
        stroke={ink.primary}
        strokeWidth="3"
        transform="rotate(-8 80 82)"
        width="64"
        x="48"
        y="50"
      />
      <g transform="rotate(-8 80 82)">
        {pips.map(([cx, cy]) => (
          <circle
            cx={cx}
            cy={cy}
            fill={ink.primary}
            key={`${cx},${cy}`}
            r="6"
          />
        ))}
      </g>
      <rect
        fill={ink.paper}
        height="36"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="160"
        x="132"
        y="64"
      />
      {groups.map((width, index) => {
        /** Left edge of the group. */
        const x =
          144 + groups.slice(0, index).reduce((sum, w) => sum + w + 10, 0);
        return (
          <g key={index}>
            <rect
              fill={ink.strong}
              height="8"
              rx="2"
              width={width}
              x={x}
              y="78"
            />
            {index < groups.length - 1 && (
              <rect
                fill={ink.primary}
                height="3"
                rx="1.5"
                width="5"
                x={x + width + 2.5}
                y="80.5"
              />
            )}
          </g>
        );
      })}
    </ContentsIllustration>
  );
}
