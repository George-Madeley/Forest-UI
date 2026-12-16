import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Columns of the dot grid. */
const columns = [84, 112, 140, 168, 196, 224];
/** Rows of the dot grid. */
const rows = [56, 84, 112, 140];

/**
 * A dots background: an even grid of small dots on a surface.
 */
export default function DotsIllustration() {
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
      {rows.flatMap((cy) =>
        columns.map((cx) => (
          <circle
            cx={cx + 6}
            cy={cy - 4}
            fill={ink.strong}
            key={`${cx}-${cy}`}
            r="3"
          />
        ))
      )}
    </ContentsIllustration>
  );
}
