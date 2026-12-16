import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A grid of library tiles: dates, security, keys, maps, icons and diagrams.
 */
export default function LibrariesOtherLibrariesIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="64"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="52"
        y="20"
      />
      <rect
        fill="none"
        height="22"
        rx="3"
        stroke={ink.primary}
        strokeWidth="2"
        width="24"
        x="72"
        y="38"
      />
      <path d="M72 45h24" stroke={ink.primary} strokeWidth="2" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="66" y="70" />
      <rect
        fill={ink.paper}
        height="64"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="128"
        y="20"
      />
      <path
        d="M160 36l12 5v9c0 7-5 11-12 14-7-3-12-7-12-14v-9z"
        fill={ink.primarySoft}
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="142" y="70" />
      <rect
        fill={ink.paper}
        height="64"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="204"
        y="20"
      />
      <circle
        cx="228"
        cy="50"
        fill="none"
        r="6"
        stroke={ink.primary}
        strokeWidth="2"
      />
      <path d="M234 50h14v6" fill="none" stroke={ink.primary} strokeWidth="2" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="218" y="70" />
      <rect
        fill={ink.paper}
        height="64"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="52"
        y="96"
      />
      <path
        d="M84 140c-8-9-11-14-11-19a11 11 0 0 1 22 0c0 5-3 10-11 19z"
        fill={ink.primary}
      />
      <circle cx="84" cy="121" fill={ink.paper} r="4" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="66" y="146" />
      <rect
        fill={ink.paper}
        height="64"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="128"
        y="96"
      />
      <path
        d="M160 112l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"
        fill={ink.primary}
      />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="142" y="146" />
      <rect
        fill={ink.paper}
        height="64"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="204"
        y="96"
      />
      <circle cx="226" cy="126" fill={ink.primary} r="5" />
      <circle cx="246" cy="116" fill={ink.primary} r="5" />
      <path d="M226 126L246 116" stroke={ink.primary} strokeWidth="2" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="218" y="146" />
    </ContentsIllustration>
  );
}
