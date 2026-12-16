import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Notification toasts stacked in the corner of a page, with a bell.
 */
export default function NotiIllustration() {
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
      <path d="M48 56h224" stroke={ink.line} strokeWidth="2" />
      <rect fill={ink.strong} height="6" rx="3" width="48" x="62" y="41" />
      <path
        d="M246 50h14c-2-2-3-4-3-7v-2a4 4 0 0 0-8 0v2c0 3-1 5-3 7zM251 52a2 2 0 0 0 4 0"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <circle cx="259" cy="38" fill={ink.error} r="3" />
      {[0, 1, 2].map((index) => (
        <rect
          fill={ink.muted}
          height="6"
          key={index}
          rx="3"
          width={index === 1 ? 32 : 44}
          x="62"
          y={70 + index * 14}
        />
      ))}
      {[ink.info, ink.primary, ink.success].map((accent, index) => (
        <g key={index}>
          <rect
            fill={ink.paper}
            height="22"
            rx="6"
            stroke={index === 2 ? accent : ink.line}
            strokeWidth="2"
            width="136"
            x="124"
            y={66 + index * 26}
          />
          <circle cx="137" cy={77 + index * 26} fill={accent} r="5" />
          <rect
            fill={index === 2 ? ink.strong : ink.muted}
            height="6"
            rx="3"
            width={index === 1 ? 56 : 76}
            x="149"
            y={74 + index * 26}
          />
          <path
            d={`M245 ${73 + index * 26}l6 6m0-6-6 6`}
            stroke={ink.strong}
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
