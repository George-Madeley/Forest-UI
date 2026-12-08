import { ReactNode } from "react";

import Illustration, { ink } from "~/components/Illustration";

/**
 * The status-page card: a mesh header holding `header`, over `children`.
 */
export function StatusCard({
  header,
  children,
}: {
  header: ReactNode;
  children: ReactNode;
}) {
  return (
    <Illustration>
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
    </Illustration>
  );
}

/**
 * The status page's heading and message bars.
 */
export function StatusCardText() {
  return (
    <>
      <rect fill={ink.strong} height="8" rx="4" width="72" x="124" y="102" />
      <rect fill={ink.muted} height="5" rx="2.5" width="96" x="112" y="117" />
      <rect fill={ink.muted} height="5" rx="2.5" width="76" x="122" y="127" />
    </>
  );
}

/**
 * A status page card with a mesh header and a large "404".
 */
export default function ErrorStatusIllustration() {
  return (
    <StatusCard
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
      <StatusCardText />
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
    </StatusCard>
  );
}
