import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * An app provider wrapping and feeding app-level context to its child components.
 */
export default function AppIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.primary}
        strokeWidth="2"
        width="224"
        x="48"
        y="34"
      />
      <rect fill={ink.primary} height="6" rx="3" width="56" x="64" y="48" />
      {[0, 1, 2].map((index) => (
        <circle
          cx={212 + index * 16}
          cy="51"
          fill={index === 0 ? ink.primary : ink.primarySoft}
          key={index}
          r="5"
        />
      ))}
      <path
        d="M160 60v14M96 86V74h128v12M160 74v12"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            fill={ink.paper}
            height="44"
            rx="6"
            stroke={ink.line}
            strokeWidth="2"
            width="56"
            x={68 + index * 64}
            y="86"
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="32"
            x={80 + index * 64}
            y="98"
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="40"
            x={76 + index * 64}
            y="112"
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
