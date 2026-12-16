import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Vertices of the polygon being drawn. */
const vertices = [
  [84, 120],
  [110, 56],
  [176, 48],
  [196, 104],
  [140, 136],
];

/**
 * A polygon with its vertex handles, a circle and a pencil drawing them.
 */
export default function ShapesIllustration() {
  return (
    <ContentsIllustration>
      <path
        d={`M${vertices.map(([x, y]) => `${x} ${y}`).join("L")}z`}
        fill={ink.primarySoft}
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="3"
      />
      {vertices.map(([x, y]) => (
        <rect
          fill={ink.paper}
          height="10"
          key={`${x}-${y}`}
          stroke={ink.primary}
          strokeWidth="2"
          width="10"
          x={x - 5}
          y={y - 5}
        />
      ))}
      <circle
        cx="232"
        cy="68"
        fill={ink.muted}
        r="22"
        stroke={ink.strong}
        strokeDasharray="5 4"
        strokeWidth="2"
      />
      <g transform="rotate(45 236 124)">
        <rect fill={ink.strong} height="52" rx="4" width="12" x="230" y="92" />
        <path d="M230 144h12l-6 14z" fill={ink.primary} />
      </g>
    </ContentsIllustration>
  );
}
