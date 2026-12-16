import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A folder whose index file points at the modules beside it.
 */
export default function IndexFilesIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M40 40a8 8 0 0 1 8-8h28l10 10h42a8 8 0 0 1 8 8v40a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8z"
        fill={ink.primarySoft}
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <rect fill={ink.primary} height="8" rx="4" width="48" x="56" y="66" />
      <path
        d="M88 98v48M88 122h48"
        fill="none"
        stroke={ink.line}
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="32"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="84"
        x="136"
        y="106"
      />
      <rect fill={ink.primary} height="6" rx="3" width="44" x="148" y="119" />
      {[
        { y: 24, width: 52 },
        { y: 64, width: 40 },
        { y: 144, width: 46 },
      ].map(({ y, width }) => (
        <g key={y}>
          <rect
            fill={ink.paper}
            height="28"
            rx="6"
            stroke={ink.line}
            strokeWidth="2"
            width="76"
            x="228"
            y={y}
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width={width}
            x="240"
            y={y + 11}
          />
        </g>
      ))}
      <path
        d="M220 118c8 0 0-80 8-80M220 120c8 0 0-42 8-42M220 124c8 0 0 34 8 34"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
