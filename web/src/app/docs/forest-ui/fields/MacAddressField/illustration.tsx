import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A text field holding six pairs of hex digits joined by colons. */
export default function MacAddressFieldIllustration() {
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
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <g key={index}>
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="20"
            x={64 + index * 32}
            y="83"
          />
          {index < 5 && (
            <>
              <circle cx={90 + index * 32} cy="83" fill={ink.strong} r="2" />
              <circle cx={90 + index * 32} cy="91" fill={ink.strong} r="2" />
            </>
          )}
        </g>
      ))}
      <rect fill={ink.muted} height="6" rx="3" width="120" x="48" y="122" />
    </ContentsIllustration>
  );
}
