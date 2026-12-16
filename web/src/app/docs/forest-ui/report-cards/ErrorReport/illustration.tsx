import { ink } from "~/components/contents/ContentsIllustration";

import { ReportCardFrame, ReportCardText } from "../ReportCard/illustration";

/**
 * An error report card with a mesh header and a large "404".
 */
export default function ErrorReportIllustration() {
  return (
    <ReportCardFrame
      header={
        <>
          <circle cx="160" cy="34" fill={ink.onPrimary} opacity="0.25" r="12" />
          <circle
            cx="158"
            cy="33"
            fill="none"
            r="5"
            stroke={ink.onPrimary}
            strokeWidth="2"
          />
          <path
            d="M162 37l4 4"
            stroke={ink.onPrimary}
            strokeLinecap="round"
            strokeWidth="2"
          />
          <text
            fill={ink.onPrimary}
            fontFamily="sans-serif"
            fontSize="26"
            fontWeight="800"
            textAnchor="middle"
            x="160"
            y="78"
          >
            404
          </text>
        </>
      }
    >
      <ReportCardText />
      <rect fill={ink.primary} height="12" rx="3" width="40" x="118" y="142" />
      <rect
        fill="none"
        height="12"
        rx="3"
        stroke={ink.primary}
        strokeWidth="1.5"
        width="40"
        x="164"
        y="142"
      />
    </ReportCardFrame>
  );
}
