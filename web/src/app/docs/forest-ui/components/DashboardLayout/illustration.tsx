import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** An app window with a top bar, a navigation sidebar and a content area. */
export default function DashboardLayoutIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="116"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="224"
        x="48"
        y="32"
      />
      <path d="M49 58h222M104 58v89" stroke={ink.line} strokeWidth="2" />
      <rect fill={ink.primary} height="12" rx="3" width="12" x="60" y="39" />
      <rect fill={ink.strong} height="6" rx="3" width="48" x="80" y="42" />
      <circle cx="256" cy="45" fill={ink.primarySoft} r="7" />
      {[0, 1, 2, 3].map((index) => (
        <g key={index}>
          {index === 0 && (
            <rect
              fill={ink.primarySoft}
              height="16"
              rx="4"
              width="48"
              x="52"
              y="64"
            />
          )}
          <rect
            fill={index === 0 ? ink.primary : ink.strong}
            height="8"
            rx="2"
            width="8"
            x="58"
            y={68 + index * 20}
          />
          <rect
            fill={index === 0 ? ink.primary : ink.muted}
            height="6"
            rx="3"
            width="20"
            x="72"
            y={69 + index * 20}
          />
        </g>
      ))}
      <rect fill={ink.strong} height="8" rx="4" width="64" x="116" y="68" />
      {[0, 1, 2].map((index) => (
        <rect
          fill={index === 0 ? ink.primarySoft : ink.paper}
          height="28"
          key={index}
          rx="6"
          stroke={index === 0 ? ink.primary : ink.line}
          strokeWidth="2"
          width="44"
          x={116 + index * 51}
          y="84"
        />
      ))}
      <rect fill={ink.muted} height="6" rx="3" width="144" x="116" y="122" />
      <rect fill={ink.muted} height="6" rx="3" width="104" x="116" y="134" />
    </ContentsIllustration>
  );
}
