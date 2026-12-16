import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A theme's swatches and settings restyling a component's slots.
 */
export default function ThemedComponentsIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="120"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="104"
        x="24"
        y="30"
      />
      <circle cx="48" cy="54" fill={ink.primary} r="10" />
      <circle cx="76" cy="54" fill={ink.info} r="10" />
      <circle cx="104" cy="54" fill={ink.success} r="10" />
      <rect fill={ink.strong} height="6" rx="3" width="60" x="40" y="80" />
      <rect fill={ink.muted} height="6" rx="3" width="72" x="40" y="94" />
      <rect fill={ink.muted} height="6" rx="3" width="52" x="40" y="108" />
      <rect fill={ink.muted} height="6" rx="3" width="64" x="40" y="122" />
      <path
        d="M140 90h28m-8-8 8 8-8 8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="120"
        rx="12"
        stroke={ink.primary}
        strokeWidth="2"
        width="116"
        x="180"
        y="30"
      />
      <rect
        fill={ink.primarySoft}
        height="40"
        rx="8"
        stroke={ink.primary}
        strokeDasharray="4 3"
        width="96"
        x="190"
        y="40"
      />
      <rect fill={ink.primary} height="10" rx="5" width="56" x="200" y="55" />
      <rect
        fill="none"
        height="26"
        rx="6"
        stroke={ink.strong}
        strokeDasharray="4 3"
        width="96"
        x="190"
        y="88"
      />
      <rect fill={ink.strong} height="8" rx="4" width="40" x="200" y="97" />
      <rect fill={ink.primary} height="20" rx="10" width="44" x="242" y="122" />
    </ContentsIllustration>
  );
}
