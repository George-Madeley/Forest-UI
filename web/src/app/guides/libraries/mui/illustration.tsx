import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A kit of themed components: a text field, a switch, a chip and a button.
 */
export default function LibrariesMuiIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="136"
        rx="12"
        stroke={ink.line}
        strokeWidth="2"
        width="240"
        x="40"
        y="22"
      />
      <rect
        fill="none"
        height="28"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="200"
        x="60"
        y="40"
      />
      <rect fill={ink.paper} height="6" width="34" x="70" y="37" />
      <rect fill={ink.primary} height="6" rx="3" width="30" x="72" y="37" />
      <rect fill={ink.muted} height="6" rx="3" width="90" x="72" y="51" />
      <rect fill={ink.primary} height="16" rx="8" width="32" x="60" y="84" />
      <circle cx="84" cy="92" fill={ink.onPrimary} r="6" />
      <rect fill={ink.muted} height="6" rx="3" width="60" x="102" y="89" />
      <rect
        fill={ink.primarySoft}
        height="20"
        rx="10"
        width="56"
        x="190"
        y="82"
      />
      <rect fill={ink.primary} height="6" rx="3" width="32" x="202" y="89" />
      <rect fill={ink.primary} height="26" rx="6" width="88" x="172" y="116" />
      <rect fill={ink.onPrimary} height="6" rx="3" width="48" x="192" y="126" />
      <rect
        fill="none"
        height="26"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="88"
        x="60"
        y="116"
      />
      <rect fill={ink.primary} height="6" rx="3" width="40" x="84" y="126" />
    </ContentsIllustration>
  );
}
