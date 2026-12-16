import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A path that forks between a server and a browser window, with the browser chosen.
 */
export default function LibrariesNextjsVsReactRouterIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M40 90h60c20 0 24-40 44-40h20M100 90c20 0 24 40 44 40h20"
        fill="none"
        stroke={ink.line}
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path
        d="M40 90h60c20 0 24 40 44 40h20"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="4"
      />
      <circle cx="40" cy="90" fill={ink.primary} r="8" />
      <rect
        fill={ink.paper}
        height="56"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="72"
        x="168"
        y="22"
      />
      <rect fill={ink.strong} height="6" rx="3" width="48" x="180" y="34" />
      <rect fill={ink.muted} height="6" rx="3" width="48" x="180" y="46" />
      <rect fill={ink.muted} height="6" rx="3" width="48" x="180" y="58" />
      <circle cx="230" cy="70" fill={ink.success} r="3" />
      <rect
        fill={ink.paper}
        height="68"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="112"
        x="168"
        y="96"
      />
      <path d="M168 112h112" stroke={ink.primary} strokeWidth="2" />
      <circle cx="178" cy="104" fill={ink.primary} r="2.5" />
      <circle cx="186" cy="104" fill={ink.primary} r="2.5" />
      <circle cx="194" cy="104" fill={ink.primary} r="2.5" />
      <rect fill={ink.strong} height="6" rx="3" width="56" x="180" y="122" />
      <rect fill={ink.muted} height="6" rx="3" width="80" x="180" y="136" />
      <rect
        fill={ink.primarySoft}
        height="12"
        rx="3"
        width="36"
        x="180"
        y="148"
      />
    </ContentsIllustration>
  );
}
