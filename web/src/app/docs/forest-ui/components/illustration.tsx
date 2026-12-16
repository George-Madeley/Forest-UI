import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Generic UI pieces: a text field, a button, a switch and a checkbox.
 */
export default function ComponentsIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="40"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="200"
        x="60"
        y="40"
      />
      <rect fill={ink.paper} height="8" width="52" x="72" y="36" />
      <rect fill={ink.primary} height="6" rx="3" width="44" x="76" y="37" />
      <rect fill={ink.strong} height="6" rx="3" width="96" x="76" y="57" />
      <rect fill={ink.primary} height="36" rx="8" width="96" x="60" y="100" />
      <rect fill={ink.onPrimary} height="6" rx="3" width="52" x="82" y="115" />
      <rect
        fill={ink.primarySoft}
        height="22"
        rx="11"
        width="44"
        x="174"
        y="107"
      />
      <circle cx="207" cy="118" fill={ink.primary} r="9" />
      <rect fill={ink.primary} height="22" rx="5" width="22" x="238" y="107" />
      <path
        d="M243 118l4 4 8-8"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.5"
      />
    </ContentsIllustration>
  );
}
