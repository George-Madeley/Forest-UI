import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A shield around a component box, with a crack that stops at the shield.
 */
export default function ErrorBoundaryIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M160 18l60 20v50c0 40-30 60-60 74-30-14-60-34-60-74V38z"
        fill={ink.paper}
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <rect
        fill={ink.paper}
        height="56"
        rx="6"
        stroke={ink.strong}
        strokeWidth="2"
        width="64"
        x="128"
        y="58"
      />
      <rect fill={ink.primary} height="6" rx="3" width="32" x="138" y="70" />
      <rect fill={ink.muted} height="6" rx="3" width="44" x="138" y="84" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="138" y="98" />
      <path
        d="M286 20l-16 14 9 8-20 10 7 8-32 6"
        fill="none"
        stroke={ink.error}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
      <path
        d="M232 60l6-6M232 72l6 6"
        stroke={ink.error}
        strokeLinecap="round"
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
