import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A plugin piece slotting into a build pipeline.
 */
export default function ViteIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="48"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="40"
        y="66"
      />
      <rect fill={ink.muted} height="8" rx="4" width="36" x="54" y="86" />
      <path d="M104 90h24M192 90h24" stroke={ink.strong} strokeWidth="3" />
      <rect fill={ink.primary} height="64" rx="10" width="64" x="128" y="58" />
      <path d="M166 68l-16 26h12l-6 18 18-28h-12z" fill={ink.onPrimary} />
      <rect
        fill={ink.paper}
        height="48"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="216"
        y="66"
      />
      <rect fill={ink.success} height="8" rx="4" width="36" x="230" y="86" />
    </ContentsIllustration>
  );
}
