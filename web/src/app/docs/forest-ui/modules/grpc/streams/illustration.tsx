import Illustration, { ink } from "~/components/Illustration";

/**
 * Messages flowing down a pipe from a server to a client, with a loop-back
 * arrow for a retry.
 */
export default function GrpcStreamsIllustration() {
  return (
    <Illustration>
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            fill={ink.paper}
            height="20"
            rx="5"
            stroke={ink.line}
            strokeWidth="2"
            width="64"
            x="20"
            y={60 + index * 24}
          />
          <circle
            cx="32"
            cy={70 + index * 24}
            fill={index === 0 ? ink.success : ink.muted}
            r="4"
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="32"
            x="42"
            y={67 + index * 24}
          />
        </g>
      ))}
      <path
        d="M92 82h136M92 106h136"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="2"
      />
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <circle
          cx={108 + index * 22}
          cy="94"
          fill={index % 2 === 0 ? ink.primary : ink.muted}
          key={index}
          r="5"
        />
      ))}
      <path
        d="M196 72C196 36 124 36 124 66M118 60l6 7 6-7"
        fill="none"
        stroke={ink.strong}
        strokeDasharray="5 4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="80"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="64"
        x="236"
        y="54"
      />
      <circle cx="250" cy="70" fill={ink.success} r="4" />
      <rect fill={ink.muted} height="6" rx="3" width="28" x="260" y="67" />
      <rect fill={ink.primary} height="18" rx="4" width="40" x="248" y="84" />
      <rect fill={ink.muted} height="6" rx="3" width="36" x="248" y="110" />
    </Illustration>
  );
}
