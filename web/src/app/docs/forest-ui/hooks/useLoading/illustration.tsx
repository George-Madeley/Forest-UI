import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A button showing a spinner while its action runs, then a tick once it has
 * settled.
 */
export default function UseLoadingIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.primary} height="40" rx="20" width="120" x="40" y="70" />
      <circle
        cx="100"
        cy="90"
        fill="none"
        r="10"
        stroke={ink.onPrimary}
        strokeDasharray="44 20"
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M172 90h20M186 84l6 6-6 6"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="40"
        rx="20"
        stroke={ink.primary}
        strokeWidth="2"
        width="80"
        x="204"
        y="70"
      />
      <path
        d="M232 90l7 7 14-14"
        fill="none"
        stroke={ink.success}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.muted} height="6" rx="3" width="120" x="40" y="124" />
      <rect fill={ink.primary} height="6" rx="3" width="72" x="40" y="124" />
    </ContentsIllustration>
  );
}
