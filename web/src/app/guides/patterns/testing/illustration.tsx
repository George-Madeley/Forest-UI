import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A test run: a component under test beside a list of passing checks.
 */
export default function TestingIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="88"
        rx="10"
        stroke={ink.primary}
        strokeDasharray="6 4"
        strokeWidth="2"
        width="104"
        x="28"
        y="46"
      />
      <circle cx="56" cy="76" fill={ink.primarySoft} r="12" />
      <rect fill={ink.strong} height="8" rx="4" width="44" x="76" y="66" />
      <rect fill={ink.muted} height="6" rx="3" width="32" x="76" y="80" />
      <rect fill={ink.primary} height="18" rx="9" width="56" x="48" y="102" />
      <rect
        fill={ink.paper}
        height="132"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="140"
        x="156"
        y="24"
      />
      {[44, 72, 100, 128].map((y, index) => (
        <g key={y}>
          <circle
            cx="178"
            cy={y + 4}
            fill={index === 3 ? ink.warning : ink.success}
            r="9"
          />
          <path
            d={
              index === 3
                ? `M178 ${y - 1}v5M178 ${y + 8}v1`
                : `M173 ${y + 4}l4 4 7-8`
            }
            fill="none"
            stroke={ink.paper}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
          <rect
            fill={index === 0 ? ink.strong : ink.muted}
            height="7"
            rx="3.5"
            width={[84, 70, 92, 60][index]}
            x="196"
            y={y + 1}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
