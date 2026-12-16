import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A padlocked gate in front of a page, with an arrow round to a login card.
 */
export default function AuthGuardIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="112"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="96"
        x="44"
        y="34"
      />
      <rect fill={ink.strong} height="6" rx="3" width="48" x="58" y="48" />
      {[0, 1, 2, 3].map((index) => (
        <rect
          fill={ink.muted}
          height="5"
          key={index}
          rx="2.5"
          width={index % 2 ? 52 : 68}
          x="58"
          y={66 + index * 14}
        />
      ))}
      {[0, 1, 2, 3, 4].map((index) => (
        <rect
          fill={ink.strong}
          height="104"
          key={index}
          rx="2"
          width="4"
          x={34 + index * 26}
          y="40"
        />
      ))}
      <rect fill={ink.strong} height="4" rx="2" width="112" x="34" y="58" />
      <rect fill={ink.strong} height="4" rx="2" width="112" x="34" y="122" />
      <path
        d="M80 86 v-8 a10 10 0 0 1 20 0 v8"
        fill="none"
        stroke={ink.primary}
        strokeWidth="4"
      />
      <rect fill={ink.primary} height="24" rx="4" width="32" x="74" y="84" />
      <circle cx="90" cy="94" fill={ink.onPrimary} r="3" />
      <rect fill={ink.onPrimary} height="6" rx="1" width="2" x="89" y="95" />
      <path
        d="M152 140 C 196 156, 214 128, 214 108"
        fill="none"
        markerEnd="url(#auth-guard-arrow)"
        stroke={ink.primary}
        strokeDasharray="5 5"
        strokeWidth="2"
      />
      <defs>
        <marker
          id="auth-guard-arrow"
          markerHeight="8"
          markerWidth="8"
          orient="auto"
          refX="4"
          refY="4"
        >
          <path d="M0 0 L8 4 L0 8 z" fill={ink.primary} />
        </marker>
      </defs>
      <rect
        fill={ink.paper}
        height="76"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="88"
        x="182"
        y="26"
      />
      <circle cx="226" cy="44" fill={ink.primarySoft} r="9" />
      <rect fill={ink.muted} height="8" rx="3" width="64" x="194" y="60" />
      <rect fill={ink.muted} height="8" rx="3" width="64" x="194" y="72" />
      <rect fill={ink.primary} height="10" rx="3" width="36" x="208" y="86" />
    </ContentsIllustration>
  );
}
