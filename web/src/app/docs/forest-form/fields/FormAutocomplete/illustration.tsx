import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label beside an input being typed in, with matching options below. */
export default function FormAutocompleteIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="56" x="40" y="40" />
      <rect
        fill={ink.paper}
        height="36"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="160"
        x="120"
        y="26"
      />
      <rect fill={ink.strong} height="6" rx="3" width="28" x="132" y="41" />
      <rect fill={ink.primary} height="18" width="2" x="164" y="35" />
      <rect
        fill={ink.paper}
        height="64"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="160"
        x="120"
        y="70"
      />
      <rect fill={ink.primarySoft} height="28" width="156" x="122" y="72" />
      {[83, 113].map((y) => (
        <g key={y}>
          <rect fill={ink.primary} height="6" rx="3" width="28" x="132" y={y} />
          <rect fill={ink.strong} height="6" rx="3" width="40" x="162" y={y} />
        </g>
      ))}
    </ContentsIllustration>
  );
}
