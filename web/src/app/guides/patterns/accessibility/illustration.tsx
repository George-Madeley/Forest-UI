import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * The accessibility figure above a row of keyboard keys, one with focus.
 */
export default function AccessibilityIllustration() {
  return (
    <ContentsIllustration>
      <circle
        cx="160"
        cy="64"
        fill={ink.primarySoft}
        r="46"
        stroke={ink.primary}
        strokeWidth="2"
      />
      <circle cx="160" cy="40" fill={ink.primary} r="7" />
      <path
        d="M130 54l30 6 30-6M160 60v20l-14 24M160 80l14 24"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="6"
      />
      {[
        { x: 76, width: 44 },
        { x: 128, width: 28 },
        { x: 164, width: 28 },
        { x: 200, width: 44 },
      ].map(({ x, width }, index) => (
        <g key={x}>
          <rect
            fill={ink.paper}
            height="30"
            rx="6"
            stroke={index === 1 ? ink.primary : ink.line}
            strokeWidth={index === 1 ? 3 : 2}
            width={width}
            x={x}
            y="128"
          />
          <rect
            fill={index === 1 ? ink.primary : ink.muted}
            height="6"
            rx="3"
            width={width - 20}
            x={x + 10}
            y="140"
          />
        </g>
      ))}
      <rect
        fill="none"
        height="40"
        rx="10"
        stroke={ink.primary}
        strokeDasharray="4 3"
        strokeWidth="2"
        width="38"
        x="123"
        y="123"
      />
    </ContentsIllustration>
  );
}
