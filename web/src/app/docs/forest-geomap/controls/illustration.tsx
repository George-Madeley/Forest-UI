import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A map with zoom buttons, a layer switcher and a scale bar.
 */
export default function ControlsIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="116"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="200"
        x="60"
        y="32"
      />
      <path
        d="M60 112c30-20 60 10 100-10s70-20 100-6"
        fill="none"
        stroke={ink.muted}
        strokeWidth="10"
      />
      <rect
        fill={ink.paper}
        height="48"
        rx="6"
        stroke={ink.strong}
        strokeWidth="2"
        width="24"
        x="72"
        y="44"
      />
      <path
        d="M72 68h24M78 56h12M84 50v12M78 80h12"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <rect fill={ink.primary} height="28" rx="6" width="28" x="220" y="44" />
      <path
        d="M234 50l9 5-9 5-9-5zM225 61l9 5 9-5"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M184 132v4h56v-4M212 132v4"
        fill="none"
        stroke={ink.strong}
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
