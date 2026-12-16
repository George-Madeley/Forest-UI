import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * An open book with a bookmark, in front of a docs page in a browser and a
 * video course.
 */
export default function LearnResourcesIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="84"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="124"
        x="172"
        y="16"
      />
      <path d="M172 34h124" stroke={ink.line} strokeWidth="2" />
      <circle cx="183" cy="25" fill={ink.error} r="3" />
      <circle cx="193" cy="25" fill={ink.warning} r="3" />
      <circle cx="203" cy="25" fill={ink.success} r="3" />
      <rect fill={ink.strong} height="6" rx="3" width="40" x="240" y="44" />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="240" y="56" />
      <rect fill={ink.muted} height="6" rx="3" width="32" x="240" y="68" />
      <rect
        fill={ink.paper}
        height="62"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="96"
        x="20"
        y="100"
      />
      <rect
        fill={ink.primarySoft}
        height="40"
        rx="4"
        width="84"
        x="26"
        y="106"
      />
      <circle cx="68" cy="126" fill={ink.primary} r="12" />
      <path d="M64 119v14l11-7z" fill={ink.onPrimary} />
      <rect fill={ink.muted} height="4" rx="2" width="84" x="26" y="152" />
      <rect fill={ink.primary} height="4" rx="2" width="36" x="26" y="152" />
      <path
        d="M160 60c-20-10-46-12-68-8v90c22-4 48-2 68 8z"
        fill={ink.paper}
        stroke={ink.line}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M160 60c20-10 46-12 68-8v90c-22-4-48-2-68 8z"
        fill={ink.paper}
        stroke={ink.line}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path d="M160 60v90" stroke={ink.primary} strokeWidth="3" />
      <rect fill={ink.strong} height="6" rx="3" width="44" x="104" y="70" />
      <rect fill={ink.muted} height="6" rx="3" width="48" x="104" y="84" />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="104" y="98" />
      <rect fill={ink.muted} height="6" rx="3" width="46" x="104" y="112" />
      <rect fill={ink.muted} height="6" rx="3" width="34" x="104" y="126" />
      <rect fill={ink.muted} height="6" rx="3" width="44" x="172" y="70" />
      <rect
        fill={ink.primarySoft}
        height="20"
        rx="4"
        width="48"
        x="172"
        y="84"
      />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="172" y="112" />
      <rect fill={ink.muted} height="6" rx="3" width="30" x="172" y="126" />
      <path d="M204 48v30l7-6 7 6V48z" fill={ink.primary} />
    </ContentsIllustration>
  );
}
