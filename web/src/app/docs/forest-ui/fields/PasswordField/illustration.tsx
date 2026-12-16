import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A password field with masked input, a visibility toggle and a strength meter.
 */
export default function PasswordFieldIllustration() {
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
      {[0, 1, 2, 3, 4, 5, 6].map((index) => (
        <circle
          cx={76 + index * 16}
          cy="82"
          fill={ink.strong}
          key={index}
          r="5"
        />
      ))}
      <path
        d="M224 82c5-8 11-12 18-12s13 4 18 12c-5 8-11 12-18 12s-13-4-18-12z"
        fill="none"
        stroke={ink.strong}
        strokeWidth="3"
      />
      <circle cx="242" cy="82" fill={ink.strong} r="4" />
      {[0, 1, 2, 3, 4].map((index) => (
        <rect
          fill={index < 3 ? ink.primary : ink.muted}
          height="6"
          key={index}
          rx="3"
          width="38"
          x={52 + index * 44.5}
          y="118"
        />
      ))}
    </ContentsIllustration>
  );
}
