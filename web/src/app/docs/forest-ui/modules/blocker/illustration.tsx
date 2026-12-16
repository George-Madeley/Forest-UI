import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A navigation arrow stopped by a barrier, with a "leave page?" confirmation.
 */
export default function BlockerIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M48 92h52M90 80l12 12-12 12"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.error} height="68" rx="5" width="10" x="112" y="58" />
      <rect
        fill={ink.paper}
        height="92"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="124"
        x="144"
        y="46"
      />
      <circle cx="166" cy="66" fill={ink.warning} r="8" />
      <path
        d="M166 62v4"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <circle cx="166" cy="71" fill={ink.paper} r="1.5" />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="182" y="63" />
      <rect fill={ink.muted} height="6" rx="3" width="96" x="158" y="84" />
      <rect fill={ink.muted} height="6" rx="3" width="68" x="158" y="96" />
      <rect
        fill="none"
        height="16"
        rx="4"
        stroke={ink.primary}
        strokeWidth="2"
        width="40"
        x="172"
        y="112"
      />
      <rect fill={ink.primary} height="4" rx="2" width="22" x="181" y="118" />
      <rect fill={ink.primary} height="18" rx="4" width="40" x="218" y="111" />
      <rect fill={ink.onPrimary} height="4" rx="2" width="22" x="227" y="118" />
    </ContentsIllustration>
  );
}
