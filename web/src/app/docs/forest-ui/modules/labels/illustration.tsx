import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Object keys on the left formatted into readable label chips on the right.
 */
export default function LabelsIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="100"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="100"
        x="48"
        y="40"
      />
      {[
        [36, 48],
        [28, 56],
        [44, 64],
      ].map(([keyWidth, chipWidth], index) => (
        <g key={index}>
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width={keyWidth}
            x="62"
            y={57 + index * 30}
          />
          <circle
            cx={68 + keyWidth}
            cy={57.5 + index * 30}
            fill={ink.strong}
            r="1.5"
          />
          <circle
            cx={68 + keyWidth}
            cy={62.5 + index * 30}
            fill={ink.strong}
            r="1.5"
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width={60 - keyWidth}
            x={74 + keyWidth}
            y={57 + index * 30}
          />
          <path
            d={`M154 ${60 + index * 30}h22m-6-6 6 6-6 6`}
            fill="none"
            stroke={ink.primary}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <rect
            fill={ink.primarySoft}
            height="22"
            rx="11"
            width={chipWidth + 24}
            x="184"
            y={49 + index * 30}
          />
          <rect
            fill={ink.primary}
            height="6"
            rx="3"
            width={chipWidth}
            x="196"
            y={57 + index * 30}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
