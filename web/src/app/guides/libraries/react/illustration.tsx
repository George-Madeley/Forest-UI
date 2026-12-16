import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * An atom of three orbits around a nucleus, between two component cards.
 */
export default function LibrariesReactIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="76"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="24"
        y="52"
      />
      <rect fill={ink.strong} height="6" rx="3" width="40" x="36" y="66" />
      <rect fill={ink.muted} height="6" rx="3" width="32" x="36" y="80" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="36" y="94" />
      <rect fill={ink.muted} height="6" rx="3" width="24" x="36" y="108" />
      <rect
        fill={ink.paper}
        height="76"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="232"
        y="52"
      />
      <rect fill={ink.strong} height="6" rx="3" width="40" x="244" y="66" />
      <rect fill={ink.muted} height="6" rx="3" width="28" x="244" y="80" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="244" y="94" />
      <rect fill={ink.muted} height="6" rx="3" width="30" x="244" y="108" />
      <circle cx="160" cy="90" fill={ink.primarySoft} r="56" />
      <ellipse
        cx="160"
        cy="90"
        fill="none"
        rx="62"
        ry="22"
        stroke={ink.primary}
        strokeWidth="3"
        transform="rotate(0 160 90)"
      />
      <ellipse
        cx="160"
        cy="90"
        fill="none"
        rx="62"
        ry="22"
        stroke={ink.primary}
        strokeWidth="3"
        transform="rotate(60 160 90)"
      />
      <ellipse
        cx="160"
        cy="90"
        fill="none"
        rx="62"
        ry="22"
        stroke={ink.primary}
        strokeWidth="3"
        transform="rotate(120 160 90)"
      />
      <circle cx="160" cy="90" fill={ink.primary} r="10" />
    </ContentsIllustration>
  );
}
