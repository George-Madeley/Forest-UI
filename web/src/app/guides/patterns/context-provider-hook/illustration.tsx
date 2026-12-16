import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A provider at the top of a component tree, read directly by a component
 * deep below it.
 */
export default function ContextProviderHookIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M160 50v20M160 70H96v24M160 70h64v24M96 118v14M96 132H64v8M96 132h32v8M224 118v22"
        fill="none"
        stroke={ink.line}
        strokeWidth="2"
      />
      <rect fill={ink.primary} height="30" rx="8" width="96" x="112" y="20" />
      <rect fill={ink.onPrimary} height="6" rx="3" width="56" x="132" y="32" />
      {[
        { x: 68, y: 94, width: 56 },
        { x: 196, y: 94, width: 56 },
        { x: 40, y: 140, width: 48 },
        { x: 104, y: 140, width: 48 },
        { x: 200, y: 140, width: 48 },
      ].map(({ x, y, width }) => (
        <rect
          fill={ink.paper}
          height="24"
          key={`${x}-${y}`}
          rx="6"
          stroke={x === 104 ? ink.primary : ink.line}
          strokeWidth="2"
          width={width}
          x={x}
          y={y}
        />
      ))}
      <rect
        fill={ink.primarySoft}
        height="8"
        rx="4"
        width="28"
        x="114"
        y="148"
      />
      <path
        d="M208 36c64 0 80 60 40 96-20 18-60 20-88 20"
        fill="none"
        stroke={ink.primary}
        strokeDasharray="5 5"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <path
        d="M166 146l-8 6 8 6"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
