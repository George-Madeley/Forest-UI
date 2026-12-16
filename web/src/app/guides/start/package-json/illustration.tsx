import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A JSON file of keys and values beside a package box.
 */
export default function PackageJsonIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="136"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="168"
        x="40"
        y="22"
      />
      <path
        d="M60 42c-6 0-8 3-8 8v20c0 4-2 6-6 6 4 0 6 2 6 6v20c0 5 2 8 8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <rect fill={ink.strong} height="8" rx="4" width="36" x="72" y="48" />
      <rect fill={ink.primary} height="8" rx="4" width="56" x="114" y="48" />
      <rect fill={ink.strong} height="8" rx="4" width="44" x="72" y="68" />
      <rect fill={ink.muted} height="8" rx="4" width="40" x="122" y="68" />
      <rect fill={ink.strong} height="8" rx="4" width="30" x="72" y="88" />
      <rect fill={ink.muted} height="8" rx="4" width="64" x="108" y="88" />
      <rect fill={ink.strong} height="8" rx="4" width="40" x="72" y="108" />
      <rect fill={ink.primary} height="8" rx="4" width="48" x="118" y="108" />
      <rect fill={ink.muted} height="8" rx="4" width="56" x="72" y="128" />
      <path
        d="M228 86l40-18 40 18v44l-40 18-40-18z"
        fill={ink.primarySoft}
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M228 86l40 18 40-18M268 104v44"
        fill="none"
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M248 77l40 18v14"
        fill="none"
        stroke={ink.primary}
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
