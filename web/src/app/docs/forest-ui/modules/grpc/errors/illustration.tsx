import Illustration, { ink } from "~/components/Illustration";

/**
 * A request bouncing off a server with an error, signposted to a login door.
 */
export default function GrpcErrorsIllustration() {
  return (
    <Illustration>
      <rect
        fill={ink.paper}
        height="56"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="64"
        x="24"
        y="32"
      />
      <rect fill={ink.primary} height="6" rx="3" width="32" x="36" y="46" />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="36" y="60" />
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            fill={ink.paper}
            height="20"
            rx="5"
            stroke={ink.line}
            strokeWidth="2"
            width="60"
            x="236"
            y={32 + index * 24}
          />
          <circle cx="248" cy={42 + index * 24} fill={ink.muted} r="4" />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="28"
            x="258"
            y={39 + index * 24}
          />
        </g>
      ))}
      <path
        d="M96 52h118M206 45l8 7-8 7"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <circle cx="124" cy="52" fill={ink.primary} r="4" />
      <path
        d="M216 74Q204 132 160 134M168 127l-8 7 8 7"
        fill="none"
        stroke={ink.error}
        strokeDasharray="5 4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <circle cx="222" cy="64" fill={ink.error} r="10" />
      <path
        d="M218 60l8 8M226 60l-8 8"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <path
        d="M134 120v42"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path d="M100 108h48v18h-48l-8-9z" fill={ink.primary} />
      <rect fill={ink.onPrimary} height="4" rx="2" width="28" x="108" y="115" />
      <rect
        fill={ink.paper}
        height="56"
        rx="3"
        stroke={ink.strong}
        strokeWidth="2"
        width="38"
        x="36"
        y="108"
      />
      <circle cx="66" cy="138" fill={ink.primary} r="3" />
    </Illustration>
  );
}
