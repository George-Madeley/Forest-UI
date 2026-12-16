import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A file list with unused entries struck out.
 */
export default function KnipIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="124"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="180"
        x="70"
        y="28"
      />
      <rect fill={ink.strong} height="8" rx="4" width="96" x="92" y="50" />
      <rect fill={ink.muted} height="8" rx="4" width="120" x="92" y="74" />
      <path
        d="M86 78h140"
        stroke={ink.error}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <rect fill={ink.strong} height="8" rx="4" width="80" x="92" y="98" />
      <rect fill={ink.muted} height="8" rx="4" width="104" x="92" y="122" />
      <path
        d="M86 126h124"
        stroke={ink.error}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <circle cx="232" cy="54" fill={ink.success} r="7" />
      <circle cx="232" cy="102" fill={ink.success} r="7" />
    </ContentsIllustration>
  );
}
