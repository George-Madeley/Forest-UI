import { ink } from "~/components/contents/ContentsIllustration";

import { ReportCardFrame } from "../ReportCard/illustration";

/**
 * A loading report card with a spinner arc in the header's avatar.
 */
export default function LoadingReportIllustration() {
  return (
    <ReportCardFrame
      header={
        <>
          <circle cx="160" cy="52" fill={ink.onPrimary} opacity="0.25" r="22" />
          <circle
            cx="160"
            cy="52"
            fill="none"
            opacity="0.35"
            r="15"
            stroke={ink.onPrimary}
            strokeWidth="3"
          />
          <path
            d="M160 37a15 15 0 0 1 15 15"
            fill="none"
            stroke={ink.onPrimary}
            strokeLinecap="round"
            strokeWidth="3"
          />
        </>
      }
    >
      <rect fill={ink.strong} height="8" rx="4" width="56" x="132" y="110" />
      <rect fill={ink.muted} height="5" rx="2.5" width="88" x="116" y="126" />
      <rect fill={ink.muted} height="5" rx="2.5" width="64" x="128" y="136" />
    </ReportCardFrame>
  );
}
