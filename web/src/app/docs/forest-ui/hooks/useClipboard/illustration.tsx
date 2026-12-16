import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A code card with a copy button, copied onto a clipboard that shows a check.
 */
export default function UseClipboardIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="96"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="128"
        x="40"
        y="42"
      />
      <rect fill={ink.primary} height="8" rx="4" width="56" x="56" y="62" />
      <rect fill={ink.strong} height="8" rx="4" width="80" x="56" y="80" />
      <rect fill={ink.muted} height="8" rx="4" width="64" x="56" y="98" />
      <rect fill={ink.muted} height="8" rx="4" width="40" x="56" y="116" />
      <rect
        fill={ink.primarySoft}
        height="24"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="24"
        x="134"
        y="52"
      />
      <path
        d="M140 70v-12h10M144 62h10v10h-10z"
        fill="none"
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M180 90h22M196 82l8 8-8 8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="104"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="76"
        x="214"
        y="40"
      />
      <rect fill={ink.strong} height="14" rx="5" width="36" x="234" y="33" />
      <circle cx="252" cy="96" fill={ink.success} r="20" />
      <path
        d="M242 96l7 7 13-14"
        fill="none"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
    </ContentsIllustration>
  );
}
