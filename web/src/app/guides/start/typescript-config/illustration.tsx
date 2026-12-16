import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A root config referencing two others: one for the browser, one for Node.
 */
export default function TypeScriptConfigIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M160 58v18M160 76H88v18M160 76h72v18"
        fill="none"
        stroke={ink.primary}
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="40"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="100"
        x="110"
        y="18"
      />
      <rect fill={ink.primary} height="18" rx="4" width="18" x="120" y="29" />
      <rect fill={ink.strong} height="6" rx="3" width="52" x="146" y="31" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="146" y="41" />
      <rect
        fill={ink.paper}
        height="66"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="112"
        x="32"
        y="94"
      />
      <rect fill={ink.muted} height="30" rx="4" width="44" x="44" y="106" />
      <path d="M44 114h44" stroke={ink.line} strokeWidth="2" />
      <rect fill={ink.strong} height="6" rx="3" width="36" x="96" y="110" />
      <rect fill={ink.muted} height="6" rx="3" width="28" x="96" y="122" />
      <rect fill={ink.primary} height="6" rx="3" width="56" x="44" y="144" />
      <rect
        fill={ink.paper}
        height="66"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="112"
        x="176"
        y="94"
      />
      <path
        d="M210 106l12 7v14l-12 7-12-7v-14z"
        fill={ink.success}
        opacity="0.85"
      />
      <rect fill={ink.strong} height="6" rx="3" width="36" x="232" y="110" />
      <rect fill={ink.muted} height="6" rx="3" width="28" x="232" y="122" />
      <rect fill={ink.primary} height="6" rx="3" width="56" x="188" y="144" />
    </ContentsIllustration>
  );
}
