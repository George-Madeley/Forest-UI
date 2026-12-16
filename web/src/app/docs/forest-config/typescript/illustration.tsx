import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A base config extended by an app config.
 */
export default function TypeScriptIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.primarySoft}
        height="64"
        rx="10"
        stroke={ink.primary}
        strokeWidth="2"
        width="120"
        x="100"
        y="20"
      />
      <text
        fill={ink.primary}
        fontFamily="monospace"
        fontSize="22"
        fontWeight="bold"
        textAnchor="middle"
        x="160"
        y="60"
      >
        TS
      </text>
      <path
        d="M160 84v16M110 100h100M110 100v14M210 100v14"
        fill="none"
        stroke={ink.strong}
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="44"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="80"
        x="70"
        y="114"
      />
      <rect fill={ink.muted} height="8" rx="4" width="48" x="86" y="132" />
      <rect
        fill={ink.paper}
        height="44"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="80"
        x="170"
        y="114"
      />
      <rect fill={ink.muted} height="8" rx="4" width="48" x="186" y="132" />
    </ContentsIllustration>
  );
}
