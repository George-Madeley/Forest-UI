import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A server sending a page to a browser window, which takes over once it has
 * hydrated.
 */
export default function UseSsrIllustration() {
  return (
    <ContentsIllustration>
      {[52, 82, 112].map((y) => (
        <g key={y}>
          <rect
            fill={ink.paper}
            height="24"
            rx="4"
            stroke={ink.strong}
            strokeWidth="2"
            width="72"
            x="40"
            y={y}
          />
          <circle cx="54" cy={y + 12} fill={ink.primary} r="3" />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="36"
            x="66"
            y={y + 9}
          />
        </g>
      ))}
      <path
        d="M128 90h40M160 82l8 8-8 8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="96"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="104"
        x="184"
        y="42"
      />
      <path d="M184 60h104" stroke={ink.primary} strokeWidth="2" />
      <rect fill={ink.strong} height="8" rx="4" width="64" x="196" y="74" />
      <rect fill={ink.muted} height="6" rx="3" width="80" x="196" y="92" />
      <circle cx="262" cy="116" fill={ink.primarySoft} r="12" />
      <path
        d="M262 108c-4 5-6 8-6 11a6 6 0 0012 0c0-3-2-6-6-11z"
        fill={ink.primary}
      />
    </ContentsIllustration>
  );
}
