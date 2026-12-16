import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A tall dialog with lines of monospace text and a cursor.
 */
export default function EditorDialogIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="152"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="192"
        x="64"
        y="14"
      />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="80" y="28" />
      <rect
        fill="none"
        height="94"
        rx="4"
        stroke={ink.line}
        strokeWidth="1.5"
        width="160"
        x="80"
        y="42"
      />
      {[
        [0, 24],
        [12, 48],
        [12, 36],
        [24, 52],
        [12, 20],
        [0, 12],
      ].map(([indent, width], index) => (
        <rect
          fill={index === 3 ? ink.primary : ink.muted}
          height="5"
          key={index}
          rx="1"
          width={width}
          x={90 + indent}
          y={52 + index * 13}
        />
      ))}
      <path
        d="M170 114v10"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <rect
        fill="none"
        height="14"
        rx="4"
        stroke={ink.primary}
        strokeWidth="2"
        width="36"
        x="160"
        y="144"
      />
      <rect fill={ink.primary} height="14" rx="4" width="36" x="204" y="144" />
    </ContentsIllustration>
  );
}
