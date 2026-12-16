import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A string with HTML tags passing the check, and a plain string failing it.
 */
export default function IsHtmlIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="36"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="168"
        x="52"
        y="44"
      />
      <path
        d="M74 55l-8 7 8 7M96 55l8 7-8 7M164 55l-8 7 8 7M168 70l6-16M194 55l8 7-8 7"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <rect fill={ink.primary} height="6" rx="3" width="12" x="80" y="59" />
      <rect fill={ink.strong} height="6" rx="3" width="40" x="112" y="59" />
      <rect fill={ink.primary} height="6" rx="3" width="12" x="178" y="59" />
      <circle cx="250" cy="62" fill={ink.success} r="14" />
      <path
        d="M243 62l5 5 9-10"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="36"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="168"
        x="52"
        y="100"
      />
      {[
        [66, 52],
        [124, 36],
        [166, 28],
      ].map(([x, width]) => (
        <rect
          fill={ink.strong}
          height="6"
          key={x}
          rx="3"
          width={width}
          x={x}
          y="115"
        />
      ))}
      <circle cx="250" cy="118" fill={ink.error} r="14" />
      <path
        d="M245 113l10 10m0-10-10 10"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
