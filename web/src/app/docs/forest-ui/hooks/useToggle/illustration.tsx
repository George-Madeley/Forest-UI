import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A switch on and a switch off, with arrows flipping between them.
 */
export default function UseToggleIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.primary} height="40" rx="20" width="88" x="116" y="42" />
      <circle cx="182" cy="62" fill={ink.onPrimary} r="14" />
      <path
        d="M128 62l5 5 9-10"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.muted}
        height="40"
        rx="20"
        stroke={ink.line}
        strokeWidth="2"
        width="88"
        x="116"
        y="98"
      />
      <circle
        cx="138"
        cy="118"
        fill={ink.paper}
        r="14"
        stroke={ink.line}
        strokeWidth="2"
      />
      <path
        d="M212 62c36 0 36 56 0 56M220 110l-8 8 8 8M108 118c-36 0-36-56 0-56M100 54l8 8-8 8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
