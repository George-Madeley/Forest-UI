import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A navigation tree of nested items, with the current item highlighted.
 */
export default function NavigationIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="120"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="176"
        x="72"
        y="30"
      />
      <rect
        fill={ink.primarySoft}
        height="20"
        rx="6"
        width="124"
        x="112"
        y="78"
      />
      <path
        d="M95 44l5 5 5-5M97 102l5 5-5 5M97 124l5 5-5 5"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M100 56v32M100 68h10M100 88h10"
        fill="none"
        stroke={ink.line}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="114" y="44" />
      <rect fill={ink.muted} height="6" rx="3" width="56" x="120" y="65" />
      <rect fill={ink.primary} height="6" rx="3" width="72" x="120" y="85" />
      <rect fill={ink.strong} height="6" rx="3" width="52" x="114" y="104" />
      <rect fill={ink.strong} height="6" rx="3" width="76" x="114" y="126" />
    </ContentsIllustration>
  );
}
