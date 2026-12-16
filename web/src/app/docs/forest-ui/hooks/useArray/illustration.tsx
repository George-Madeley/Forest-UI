import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * An array of cells in brackets, with a new item being pushed onto its end.
 */
export default function UseArrayIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M48 92h-8v52h8M272 92h8v52h-8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      {[0, 1, 2, 3].map((index) => (
        <g key={index}>
          <rect
            fill={ink.paper}
            height="36"
            rx="7"
            stroke={ink.line}
            strokeWidth="2"
            width="36"
            x={56 + index * 44}
            y="100"
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="18"
            x={65 + index * 44}
            y="115"
          />
        </g>
      ))}
      <rect
        fill="none"
        height="36"
        rx="7"
        stroke={ink.primary}
        strokeDasharray="5 4"
        strokeWidth="2"
        width="36"
        x="232"
        y="100"
      />
      <rect fill={ink.primary} height="36" rx="7" width="36" x="232" y="36" />
      <rect fill={ink.onPrimary} height="6" rx="3" width="18" x="241" y="51" />
      <path
        d="M250 78v14M244 86l6 6 6-6"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
