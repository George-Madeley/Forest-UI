import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A webview calling a Rust backend across a bridge, with a fallback path.
 */
export default function CreateTauriBridgeIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="80"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="96"
        x="32"
        y="50"
      />
      <rect fill={ink.muted} height="10" rx="4" width="80" x="40" y="58" />
      <rect fill={ink.strong} height="6" rx="3" width="48" x="44" y="82" />
      <rect fill={ink.strong} height="6" rx="3" width="32" x="44" y="98" />
      <path
        d="M134 78h50"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path d="M184 72l10 6-10 6z" fill={ink.primary} />
      <path
        d="M134 108h22a8 8 0 0 0 8-8v-2"
        fill="none"
        stroke={ink.line}
        strokeDasharray="3 4"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <rect
        fill={ink.primarySoft}
        height="80"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="80"
        x="200"
        y="50"
      />
      <path
        d="M228 76l-8 14 8 14M252 76l8 14-8 14"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
