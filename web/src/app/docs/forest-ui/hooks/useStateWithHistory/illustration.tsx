import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A stack of state snapshots between undo and redo arrows.
 */
export default function UseStateWithHistoryIllustration() {
  return (
    <ContentsIllustration>
      {[0, 1].map((index) => (
        <rect
          fill={ink.paper}
          height="60"
          key={index}
          rx="8"
          stroke={ink.line}
          strokeWidth="2"
          width={80 + index * 12}
          x={120 - index * 6}
          y={40 + index * 12}
        />
      ))}
      <rect
        fill={ink.paper}
        height="60"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="104"
        x="108"
        y="64"
      />
      <rect fill={ink.strong} height="8" rx="4" width="52" x="122" y="80" />
      <rect fill={ink.muted} height="6" rx="3" width="76" x="122" y="98" />
      <path
        d="M56 78h28a16 16 0 0 1 0 32H72M64 70l-8 8 8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M264 78h-28a16 16 0 0 0 0 32h12M256 70l8 8-8 8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
