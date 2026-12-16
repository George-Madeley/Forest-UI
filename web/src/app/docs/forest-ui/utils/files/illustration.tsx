import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Widths of the text lines read from the file. */
const lines = [72, 56, 88, 64];

/**
 * A document with a folded corner, an arrow, and the text lines read from it.
 */
export default function FilesIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M56 40h48l24 24v80a6 6 0 0 1-6 6H56a6 6 0 0 1-6-6V46a6 6 0 0 1 6-6z"
        fill={ink.paper}
        stroke={ink.strong}
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M104 40v24h24"
        fill={ink.primarySoft}
        stroke={ink.strong}
        strokeLinejoin="round"
        strokeWidth="3"
      />
      {[80, 96, 112, 128].map((y, index) => (
        <rect
          fill={ink.muted}
          height="6"
          key={y}
          rx="2"
          width={index % 2 ? 40 : 52}
          x="64"
          y={y}
        />
      ))}
      <path
        d="M144 95h24M160 87l8 8-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.primarySoft}
        height="88"
        rx="10"
        stroke={ink.primary}
        strokeWidth="3"
        width="112"
        x="184"
        y="51"
      />
      {lines.map((width, index) => (
        <rect
          fill={ink.primary}
          height="8"
          key={index}
          rx="2"
          width={width}
          x="198"
          y={67 + index * 16}
        />
      ))}
    </ContentsIllustration>
  );
}
