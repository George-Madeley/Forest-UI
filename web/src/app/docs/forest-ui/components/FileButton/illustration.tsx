import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A button with an upload arrow, and a document lifting off it.
 */
export default function FileButtonIllustration() {
  return (
    <ContentsIllustration>
      <g transform="rotate(-8 168 64)">
        <path
          d="M146 30 h32 l14 14 v46 h-46 z"
          fill={ink.paper}
          stroke={ink.line}
          strokeWidth="2"
        />
        <path
          d="M178 30 v14 h14"
          fill="none"
          stroke={ink.line}
          strokeWidth="2"
        />
        <rect fill={ink.muted} height="4" rx="2" width="28" x="154" y="56" />
        <rect fill={ink.muted} height="4" rx="2" width="22" x="154" y="66" />
        <rect fill={ink.muted} height="4" rx="2" width="26" x="154" y="76" />
      </g>
      {[0, 1, 2].map((index) => (
        <rect
          fill={ink.primarySoft}
          height="3"
          key={index}
          rx="1.5"
          width="14"
          x={150 + index * 10}
          y={102 + (index % 2) * 4}
        />
      ))}
      <rect fill={ink.primary} height="36" rx="6" width="140" x="90" y="118" />
      <path
        d="M114 144 v-14 m-6 6 l6 -6 l6 6"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <rect
        fill={ink.onPrimary}
        height="5"
        rx="2.5"
        width="76"
        x="132"
        y="133.5"
      />
    </ContentsIllustration>
  );
}
