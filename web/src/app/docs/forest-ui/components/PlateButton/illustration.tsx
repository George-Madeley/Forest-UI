import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A large plate button with a soft mesh background, an icon and a label. */
export default function PlateButtonIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.paper} height="112" rx="16" width="176" x="72" y="34" />
      <rect
        fill={ink.primarySoft}
        height="112"
        rx="16"
        width="176"
        x="72"
        y="34"
      />
      <circle cx="198" cy="72" fill={ink.primary} fillOpacity="0.35" r="36" />
      <circle cx="128" cy="110" fill={ink.primary} fillOpacity="0.2" r="32" />
      <circle cx="214" cy="118" fill={ink.primarySoft} r="24" />
      <circle cx="166" cy="56" fill={ink.primarySoft} r="18" />
      <rect
        fill="none"
        height="112"
        rx="16"
        stroke={ink.primary}
        strokeWidth="2"
        width="176"
        x="72"
        y="34"
      />
      <circle cx="108" cy="70" fill={ink.primary} r="18" />
      <path
        d="M100 70l6 6 10-11"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.strong} height="8" rx="4" width="80" x="90" y="112" />
      <rect
        fill={ink.strong}
        fillOpacity="0.6"
        height="6"
        rx="3"
        width="56"
        x="90"
        y="126"
      />
    </ContentsIllustration>
  );
}
