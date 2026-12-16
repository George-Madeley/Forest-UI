import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A timeline of renders where the effect skips the first and fires on each
 * later one.
 */
export default function UseUpdateEffectIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M44 112h232M268 106l8 6-8 6"
        fill="none"
        stroke={ink.line}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      {[76, 132, 188, 244].map((x, index) => (
        <g key={x}>
          <path
            d={`M${x} 98V72`}
            fill="none"
            stroke={index ? ink.primary : ink.muted}
            strokeDasharray="3 4"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <rect
            fill={ink.paper}
            height="28"
            rx="6"
            stroke={index ? ink.strong : ink.line}
            strokeWidth="2"
            width="28"
            x={x - 14}
            y="98"
          />
          <rect
            fill={index ? ink.strong : ink.muted}
            height="6"
            rx="3"
            width="14"
            x={x - 7}
            y="109"
          />
          <circle
            cx={x}
            cy="58"
            fill={index ? ink.primarySoft : ink.paper}
            r="14"
            stroke={index ? ink.primary : ink.muted}
            strokeDasharray={index ? undefined : "4 4"}
            strokeWidth="2"
          />
          <path
            d={
              index
                ? `M${x + 2} 49l-7 11h6l-2 8 7-11h-6z`
                : `M${x - 6} 52l12 12M${x + 6} 52l-12 12`
            }
            fill={index ? ink.primary : "none"}
            stroke={index ? ink.primary : ink.strong}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={index ? 1 : 3}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
