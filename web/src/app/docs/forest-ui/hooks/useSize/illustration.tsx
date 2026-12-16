import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * An element with resize handles and arrows measuring its width and height.
 */
export default function UseSizeIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="72"
        rx="6"
        stroke={ink.primary}
        strokeDasharray="6 4"
        strokeWidth="2"
        width="120"
        x="92"
        y="40"
      />
      <rect fill={ink.strong} height="8" rx="4" width="56" x="108" y="58" />
      <rect fill={ink.muted} height="6" rx="3" width="88" x="108" y="76" />
      <rect fill={ink.muted} height="6" rx="3" width="64" x="108" y="90" />
      {[
        [92, 40],
        [212, 40],
        [92, 112],
        [212, 112],
        [152, 40],
        [152, 112],
        [92, 76],
        [212, 76],
      ].map(([x, y]) => (
        <rect
          fill={ink.paper}
          height="10"
          key={`${x}-${y}`}
          rx="2"
          stroke={ink.primary}
          strokeWidth="2"
          width="10"
          x={x - 5}
          y={y - 5}
        />
      ))}
      <path
        d="M92 132h120M100 126l-8 6 8 6M204 126l8 6-8 6M232 40v72M226 48l6-8 6 8M226 104l6 8 6-8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
