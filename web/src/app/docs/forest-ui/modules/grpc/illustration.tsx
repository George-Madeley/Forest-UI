import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A client component calling a gRPC service through a chain of middleware.
 */
export default function GrpcIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="80"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="76"
        x="20"
        y="50"
      />
      <rect fill={ink.primary} height="6" rx="3" width="36" x="32" y="64" />
      <rect fill={ink.muted} height="6" rx="3" width="52" x="32" y="82" />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="32" y="96" />
      <rect fill={ink.strong} height="6" rx="3" width="44" x="32" y="110" />
      <path
        d="M104 78h30M126 71l8 7-8 7M134 102h-30M112 95l-8 7 8 7M182 78h30M204 71l8 7-8 7M212 102h-30M190 95l-8 7 8 7"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="68"
        rx="6"
        stroke={ink.primary}
        strokeDasharray="4 3"
        strokeWidth="2"
        width="36"
        x="140"
        y="56"
      />
      {[0, 1, 2].map((index) => (
        <rect
          fill={index === 1 ? ink.primary : ink.muted}
          height="8"
          key={index}
          rx="2"
          width="24"
          x="146"
          y={66 + index * 20}
        />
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
            x="220"
            y={52 + index * 26}
          />
          <circle
            cx="233"
            cy={64 + index * 26}
            fill={index === 0 ? ink.success : ink.muted}
            r="4"
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="36"
            x="244"
            y={61 + index * 26}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
