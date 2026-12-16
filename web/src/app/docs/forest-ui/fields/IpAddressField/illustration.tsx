import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A text field holding a dotted IPv4 address. */
export default function IpAddressFieldIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="48"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="224"
        x="48"
        y="62"
      />
      <rect fill={ink.paper} height="8" width="56" x="58" y="58" />
      <rect fill={ink.primary} height="6" rx="3" width="48" x="62" y="59" />
      {[0, 1, 2, 3].map((index) => (
        <g key={index}>
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="28"
            x={64 + index * 44}
            y="83"
          />
          {index < 3 && (
            <circle cx={99 + index * 44} cy="88" fill={ink.strong} r="2.5" />
          )}
        </g>
      ))}
      <rect fill={ink.muted} height="6" rx="3" width="120" x="48" y="122" />
    </ContentsIllustration>
  );
}
