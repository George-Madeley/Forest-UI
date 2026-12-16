import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Rows of the folder tree: depth, width of the name, and whether it's open. */
const rows = [
  { depth: 0, width: 36, open: true },
  { depth: 1, width: 28, open: false },
  { depth: 1, width: 24, open: true },
  { depth: 2, width: 52, open: false },
  { depth: 2, width: 40, open: false },
  { depth: 2, width: 46, open: false },
  { depth: 1, width: 32, open: false },
];

/**
 * A folder tree, with one folder open and highlighted.
 */
export default function FolderStructureIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="148"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="200"
        x="60"
        y="16"
      />
      <path
        d="M84 44v108M104 84v52"
        fill="none"
        stroke={ink.line}
        strokeWidth="2"
      />
      {rows.map((row, index) => {
        const x = 78 + row.depth * 20;
        const y = 28 + index * 19;
        return (
          <g key={index}>
            {index === 2 && (
              <rect
                fill={ink.primarySoft}
                height="17"
                rx="4"
                width="160"
                x="88"
                y={y - 2}
              />
            )}
            <path
              d={`M${x} ${y + 2}h7l2 2h9v9h-18z`}
              fill={row.open ? ink.primary : ink.strong}
            />
            <rect
              fill={row.open ? ink.strong : ink.muted}
              height="6"
              rx="3"
              width={row.width}
              x={x + 24}
              y={y + 5}
            />
          </g>
        );
      })}
    </ContentsIllustration>
  );
}
