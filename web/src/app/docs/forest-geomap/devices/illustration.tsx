import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Position and colour of each device marker. */
const devices = [
  { x: 100, y: 110, fill: ink.success },
  { x: 150, y: 64, fill: ink.warning },
  { x: 228, y: 120, fill: ink.info },
];

/**
 * Device markers on a map, one with its accuracy circle.
 */
export default function DevicesIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="116"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="200"
        x="60"
        y="32"
      />
      <path
        d="M60 92c40-10 70 20 110 4s60-30 90-20"
        fill="none"
        stroke={ink.muted}
        strokeWidth="10"
      />
      <circle cx="196" cy="80" fill={ink.primarySoft} r="34" />
      {devices.map(({ x, y, fill }) => (
        <circle
          cx={x}
          cy={y}
          fill={fill}
          key={`${x}-${y}`}
          r="7"
          stroke={ink.paper}
          strokeWidth="3"
        />
      ))}
      <circle
        cx="196"
        cy="80"
        fill={ink.primary}
        r="9"
        stroke={ink.paper}
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
