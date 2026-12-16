import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Three stacked layers, growing from declarative to framework, the top one highlighted.
 */
export default function LibrariesReactRouterModesIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M160 128l96 18-96 18-96-18z"
        fill={ink.paper}
        stroke={ink.line}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M160 96l96 18-96 18-96-18z"
        fill={ink.paper}
        stroke={ink.line}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M160 64l96 18-96 18-96-18z"
        fill={ink.primarySoft}
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path d="M160 24l20 22h-12v18h-16V46h-12z" fill={ink.primary} />
      <rect fill={ink.muted} height="6" rx="3" width="24" x="30" y="140" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="30" y="108" />
      <rect fill={ink.primary} height="6" rx="3" width="48" x="30" y="76" />
      <rect fill={ink.muted} height="6" rx="3" width="24" x="266" y="140" />
      <rect fill={ink.muted} height="6" rx="3" width="24" x="266" y="108" />
      <rect fill={ink.primary} height="6" rx="3" width="24" x="266" y="76" />
    </ContentsIllustration>
  );
}
