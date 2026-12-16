import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A repository's root linked to three workspaces, which all read one catalog.
 */
export default function YarnIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M160 54v20M160 74H70v22M160 74v22M160 74h90v22"
        fill="none"
        stroke={ink.line}
        strokeWidth="2"
      />
      <rect fill={ink.primary} height="34" rx="8" width="92" x="114" y="20" />
      <rect fill={ink.onPrimary} height="6" rx="3" width="44" x="128" y="30" />
      <rect
        fill={ink.onPrimary}
        height="6"
        opacity="0.6"
        rx="3"
        width="60"
        x="128"
        y="40"
      />
      {[24, 114, 204].map((x) => (
        <g key={x}>
          <rect
            fill={ink.paper}
            height="40"
            rx="8"
            stroke={ink.line}
            strokeWidth="2"
            width="92"
            x={x}
            y="96"
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="40"
            x={x + 12}
            y="106"
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="60"
            x={x + 12}
            y="118"
          />
          <circle cx={x + 78} cy="116" fill={ink.success} r="5" />
        </g>
      ))}
      <path
        d="M70 136v18h180v-18M160 136v18"
        fill="none"
        stroke={ink.primary}
        strokeDasharray="4 4"
        strokeWidth="2"
      />
      <rect
        fill={ink.primarySoft}
        height="18"
        rx="9"
        width="72"
        x="124"
        y="146"
      />
      <rect fill={ink.primary} height="6" rx="3" width="44" x="138" y="152" />
    </ContentsIllustration>
  );
}
