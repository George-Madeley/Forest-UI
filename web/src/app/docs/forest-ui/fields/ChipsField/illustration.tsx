import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A text field holding three chips, with the caret after them.
 */
export default function ChipsFieldIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="48"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="216"
        x="52"
        y="58"
      />
      <rect fill={ink.paper} height="8" width="64" x="64" y="54" />
      <rect fill={ink.primary} height="6" rx="3" width="56" x="68" y="55" />
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            fill={ink.muted}
            height="24"
            rx="12"
            width="52"
            x={62 + index * 58}
            y="70"
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="22"
            x={72 + index * 58}
            y="79"
          />
          <circle cx={102 + index * 58} cy="82" fill={ink.strong} r="5" />
        </g>
      ))}
      <rect fill={ink.primary} height="22" width="2" x="240" y="71" />
    </ContentsIllustration>
  );
}
