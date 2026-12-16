import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A stopwatch counting down, its progress arc partly run.
 */
export default function UseTimeoutIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="10" rx="4" width="28" x="146" y="32" />
      <rect fill={ink.strong} height="12" width="8" x="156" y="42" />
      <rect
        fill={ink.strong}
        height="10"
        rx="3"
        transform="rotate(45 160 100)"
        width="10"
        x="155"
        y="44"
      />
      <circle
        cx="160"
        cy="100"
        fill={ink.paper}
        r="46"
        stroke={ink.line}
        strokeWidth="2"
      />
      <circle
        cx="160"
        cy="100"
        fill="none"
        r="34"
        stroke={ink.muted}
        strokeWidth="6"
      />
      <path
        d="M160 66a34 34 0 1 1-29.44 51"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="6"
      />
      <path
        d="M160 100l-19 11"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <circle cx="160" cy="100" fill={ink.strong} r="4" />
    </ContentsIllustration>
  );
}
