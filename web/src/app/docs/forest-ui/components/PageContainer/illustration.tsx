import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A page with breadcrumbs and a title above its content. */
export default function PageContainerIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="120"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="208"
        x="56"
        y="30"
      />
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            fill={index === 2 ? ink.strong : ink.primary}
            height="6"
            rx="3"
            width="28"
            x={72 + index * 42}
            y="45"
          />
          {index < 2 && (
            <path
              d={`M${105 + index * 42} 45l4 3-4 3`}
              fill="none"
              stroke={ink.strong}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          )}
        </g>
      ))}
      <rect fill={ink.strong} height="12" rx="6" width="112" x="72" y="62" />
      <rect fill={ink.primary} height="24" rx="6" width="40" x="208" y="56" />
      <rect
        fill={ink.primarySoft}
        height="48"
        rx="6"
        width="84"
        x="72"
        y="88"
      />
      <rect fill={ink.muted} height="6" rx="3" width="80" x="168" y="90" />
      <rect fill={ink.muted} height="6" rx="3" width="64" x="168" y="104" />
      <rect fill={ink.muted} height="6" rx="3" width="76" x="168" y="118" />
      <rect fill={ink.muted} height="6" rx="3" width="48" x="168" y="130" />
    </ContentsIllustration>
  );
}
