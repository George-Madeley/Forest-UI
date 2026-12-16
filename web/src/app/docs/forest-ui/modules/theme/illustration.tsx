import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A window split into a light and a dark half, with a mode toggle above.
 */
export default function ThemeIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="224"
        x="48"
        y="40"
      />
      <path
        d="M160 41h101a10 10 0 0 1 10 10v90a10 10 0 0 1-10 10H160z"
        fill={ink.strong}
      />
      <line
        stroke={ink.primary}
        strokeWidth="2"
        x1="160"
        x2="160"
        y1="40"
        y2="152"
      />
      {[0, 1].map((half) => (
        <g key={half}>
          <rect
            fill={half === 0 ? ink.primary : ink.primarySoft}
            height="6"
            rx="3"
            width="48"
            x={64 + half * 112}
            y="58"
          />
          <rect
            fill={half === 0 ? ink.muted : ink.paper}
            height="6"
            rx="3"
            width="72"
            x={64 + half * 112}
            y="74"
          />
          <rect
            fill={half === 0 ? ink.primary : ink.primarySoft}
            height="20"
            rx="5"
            width="40"
            x={64 + half * 112}
            y="116"
          />
        </g>
      ))}
      <rect
        fill={ink.primarySoft}
        height="24"
        rx="12"
        width="48"
        x="136"
        y="12"
      />
      <circle cx="172" cy="24" fill={ink.primary} r="8" />
      <circle
        cx="148"
        cy="24"
        fill="none"
        r="5"
        stroke={ink.primary}
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
