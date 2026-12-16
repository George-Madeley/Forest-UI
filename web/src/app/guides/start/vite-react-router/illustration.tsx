import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A browser showing an app whose route path is split into segments, with a
 * lightning bolt for Vite.
 */
export default function ViteReactRouterIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="132"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="216"
        x="34"
        y="26"
      />
      <path d="M34 50h216" stroke={ink.line} strokeWidth="2" />
      <circle cx="48" cy="38" fill={ink.error} r="3.5" />
      <circle cx="60" cy="38" fill={ink.warning} r="3.5" />
      <circle cx="72" cy="38" fill={ink.success} r="3.5" />
      <rect fill={ink.muted} height="12" rx="6" width="140" x="92" y="32" />
      <rect fill={ink.primary} height="6" rx="3" width="22" x="100" y="35" />
      <rect fill={ink.strong} height="6" rx="3" width="30" x="128" y="35" />
      <rect fill={ink.muted} height="96" width="48" x="35" y="51" />
      <rect fill={ink.strong} height="6" rx="3" width="28" x="45" y="64" />
      <rect fill={ink.primary} height="6" rx="3" width="28" x="45" y="78" />
      <rect fill={ink.strong} height="6" rx="3" width="24" x="45" y="92" />
      <rect
        fill={ink.primarySoft}
        height="40"
        rx="6"
        width="70"
        x="96"
        y="64"
      />
      <rect
        fill={ink.primarySoft}
        height="40"
        rx="6"
        width="70"
        x="172"
        y="64"
      />
      <rect fill={ink.muted} height="8" rx="4" width="146" x="96" y="116" />
      <rect fill={ink.muted} height="8" rx="4" width="100" x="96" y="132" />
      <circle cx="262" cy="118" fill={ink.primary} r="30" />
      <path d="M266 96l-16 26h12l-4 20 16-26h-12z" fill={ink.onPrimary} />
    </ContentsIllustration>
  );
}
