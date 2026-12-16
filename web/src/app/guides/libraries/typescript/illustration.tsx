import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A code card with a squiggled error beside a typed one with a check mark.
 */
export default function LibrariesTypescriptIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="112"
        x="36"
        y="34"
      />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="52" y="54" />
      <rect fill={ink.muted} height="6" rx="3" width="80" x="52" y="70" />
      <rect fill={ink.muted} height="6" rx="3" width="56" x="52" y="86" />
      <path
        d="M52 98c5 4 10-4 15 0s10 4 15 0 10-4 15 0 10 4 15 0"
        fill="none"
        stroke={ink.error}
        strokeWidth="2"
      />
      <rect fill={ink.muted} height="6" rx="3" width="72" x="52" y="110" />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="52" y="126" />
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="112"
        x="172"
        y="34"
      />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="188" y="54" />
      <rect fill={ink.muted} height="6" rx="3" width="48" x="188" y="70" />
      <rect
        fill={ink.primarySoft}
        height="8"
        rx="4"
        width="32"
        x="240"
        y="69"
      />
      <rect fill={ink.muted} height="6" rx="3" width="56" x="188" y="86" />
      <rect fill={ink.muted} height="6" rx="3" width="80" x="188" y="102" />
      <rect fill={ink.muted} height="6" rx="3" width="44" x="188" y="118" />
      <rect fill={ink.primary} height="36" rx="8" width="36" x="252" y="16" />
      <path
        d="M262 34l6 6 11-12"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
