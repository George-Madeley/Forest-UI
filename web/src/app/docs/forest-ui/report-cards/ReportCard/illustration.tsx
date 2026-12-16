import { ReactNode } from "react";

import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * The report card: a mesh header holding `header`, over `children`.
 */
export function ReportCardFrame({
  header,
  children,
}: {
  header: ReactNode;
  children: ReactNode;
}) {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="152"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="140"
        x="90"
        y="14"
      />
      <path
        d="M98 14h124a8 8 0 0 1 8 8v68H90V22a8 8 0 0 1 8-8z"
        fill={ink.primary}
      />
      <circle cx="118" cy="40" fill={ink.onPrimary} opacity="0.12" r="16" />
      <circle cx="204" cy="68" fill={ink.onPrimary} opacity="0.12" r="18" />
      {header}
      {children}
    </ContentsIllustration>
  );
}

/**
 * The report card's heading and message bars.
 */
export function ReportCardText() {
  return (
    <>
      <rect fill={ink.strong} height="8" rx="4" width="72" x="124" y="102" />
      <rect fill={ink.muted} height="5" rx="2.5" width="96" x="112" y="117" />
      <rect fill={ink.muted} height="5" rx="2.5" width="76" x="122" y="127" />
    </>
  );
}

/**
 * A report card with a check in the header's avatar, a heading, a message and a
 * button.
 */
export default function ReportCardIllustration() {
  return (
    <ReportCardFrame
      header={
        <>
          <circle cx="160" cy="52" fill={ink.onPrimary} opacity="0.25" r="22" />
          <path
            d="M151 52l6 6 12-12"
            fill="none"
            stroke={ink.onPrimary}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
          />
        </>
      }
    >
      <ReportCardText />
      <rect fill={ink.primary} height="12" rx="3" width="40" x="140" y="142" />
    </ReportCardFrame>
  );
}
