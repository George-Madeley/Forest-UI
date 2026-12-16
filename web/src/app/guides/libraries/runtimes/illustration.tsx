import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Three runtime chips, the middle one highlighted, each wired to a board.
 */
export default function LibrariesRuntimesIllustration() {
  return (
    <ContentsIllustration>
      <path d="M60 40v-16M60 140v16" stroke={ink.line} strokeWidth="2" />
      <path d="M76 40v-16M76 140v16" stroke={ink.line} strokeWidth="2" />
      <path d="M92 40v-16M92 140v16" stroke={ink.line} strokeWidth="2" />
      <path d="M148 40v-16M148 140v16" stroke={ink.line} strokeWidth="2" />
      <path d="M160 40v-16M160 140v16" stroke={ink.line} strokeWidth="2" />
      <path d="M172 40v-16M172 140v16" stroke={ink.line} strokeWidth="2" />
      <path d="M228 40v-16M228 140v16" stroke={ink.line} strokeWidth="2" />
      <path d="M244 40v-16M244 140v16" stroke={ink.line} strokeWidth="2" />
      <path d="M260 40v-16M260 140v16" stroke={ink.line} strokeWidth="2" />
      <rect
        fill={ink.paper}
        height="100"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="44"
        y="40"
      />
      <rect
        fill={ink.primarySoft}
        height="100"
        rx="10"
        stroke={ink.primary}
        strokeWidth="2"
        width="64"
        x="128"
        y="40"
      />
      <rect
        fill={ink.paper}
        height="100"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="64"
        x="212"
        y="40"
      />
      <rect fill={ink.strong} height="6" rx="3" width="40" x="56" y="58" />
      <rect fill={ink.muted} height="6" rx="3" width="28" x="56" y="72" />
      <rect fill={ink.strong} height="6" rx="3" width="40" x="224" y="58" />
      <rect fill={ink.muted} height="6" rx="3" width="28" x="224" y="72" />
      <rect fill={ink.primary} height="6" rx="3" width="40" x="140" y="58" />
      <rect fill={ink.primary} height="6" rx="3" width="28" x="140" y="72" />
      <path d="M160 92l13 8v15l-13 8-13-8v-15z" fill={ink.primary} />
      <path
        d="M76 96l11 7v13l-11 7-11-7v-13z"
        fill="none"
        stroke={ink.strong}
        strokeWidth="2"
      />
      <circle
        cx="244"
        cy="110"
        fill="none"
        r="12"
        stroke={ink.strong}
        strokeWidth="2"
      />
      <path d="M24 24h272M24 156h272" stroke={ink.line} strokeWidth="2" />
    </ContentsIllustration>
  );
}
