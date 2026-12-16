import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A field label with an info button whose popover is open. */
export default function InfoLabelIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M112 34h148a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H136l-8 8-8-8h-8a8 8 0 0 1-8-8V42a8 8 0 0 1 8-8z"
        fill={ink.paper}
        stroke={ink.info}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <circle cx="126" cy="56" fill={ink.info} r="9" />
      <circle cx="126" cy="52" fill={ink.paper} r="1.8" />
      <path
        d="M126 56v6"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <rect fill={ink.strong} height="6" rx="3" width="96" x="144" y="46" />
      <rect fill={ink.muted} height="6" rx="3" width="112" x="144" y="60" />
      <rect fill={ink.strong} height="6" rx="3" width="56" x="56" y="95" />
      <circle
        cx="128"
        cy="98"
        fill={ink.primarySoft}
        r="8"
        stroke={ink.primary}
        strokeWidth="2"
      />
      <circle cx="128" cy="94.5" fill={ink.primary} r="1.5" />
      <path
        d="M128 98v4"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <rect
        fill={ink.paper}
        height="36"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="216"
        x="52"
        y="114"
      />
      <rect fill={ink.muted} height="6" rx="3" width="88" x="66" y="129" />
    </ContentsIllustration>
  );
}
