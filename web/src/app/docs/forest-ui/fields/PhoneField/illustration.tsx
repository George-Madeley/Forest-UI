import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A phone number field with a country code selector and the number. */
export default function PhoneFieldIllustration() {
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
      <rect
        fill={ink.primarySoft}
        height="20"
        rx="3"
        width="28"
        x="62"
        y="76"
      />
      <rect fill={ink.primary} height="7" width="28" x="62" y="82.5" />
      <path
        d="M96 84l4 4 4-4"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <path d="M112 74v24" stroke={ink.line} strokeWidth="2" />
      <path
        d="M124 86h8M128 82v8"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <rect fill={ink.strong} height="6" rx="3" width="16" x="136" y="83" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
        <rect
          fill={ink.strong}
          height="6"
          key={index}
          rx="3"
          width="9"
          x={164 + index * 12 + (index > 3 ? 6 : 0)}
          y="83"
        />
      ))}
      <rect fill={ink.muted} height="6" rx="3" width="88" x="48" y="122" />
    </ContentsIllustration>
  );
}
