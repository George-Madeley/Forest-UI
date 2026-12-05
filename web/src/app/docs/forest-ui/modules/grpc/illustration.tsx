import Illustration, { ink } from "~/components/Illustration";

/**
 * A client component streaming to and from a gRPC service.
 */
export default function GrpcIllustration() {
  return (
    <Illustration>
      <rect
        fill={ink.paper}
        height="80"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="84"
        x="48"
        y="50"
      />
      <rect fill={ink.primary} height="6" rx="3" width="40" x="60" y="64" />
      <rect fill={ink.muted} height="6" rx="3" width="60" x="60" y="82" />
      <rect fill={ink.muted} height="6" rx="3" width="44" x="60" y="96" />
      <rect fill={ink.strong} height="6" rx="3" width="52" x="60" y="110" />
      <path
        d="M142 78h48M182 71l8 7-8 7M190 102h-48M150 95l-8 7 8 7"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <circle cx={152 + index * 12} cy="78" fill={ink.primary} r="3" />
          <circle cx={156 + index * 12} cy="102" fill={ink.primary} r="3" />
        </g>
      ))}
      {[0, 1, 2].map((index) => (
        <g key={index}>
          <rect
            fill={ink.paper}
            height="24"
            rx="6"
            stroke={ink.line}
            strokeWidth="2"
            width="72"
            x="200"
            y={52 + index * 26}
          />
          <circle
            cx="213"
            cy={64 + index * 26}
            fill={index === 0 ? ink.success : ink.muted}
            r="4"
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="36"
            x="224"
            y={61 + index * 26}
          />
        </g>
      ))}
    </Illustration>
  );
}
