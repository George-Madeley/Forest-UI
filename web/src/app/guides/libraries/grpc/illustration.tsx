import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A browser and a server joined by a typed connection, with a proto file above.
 */
export default function LibrariesGrpcIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="72"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="88"
        x="20"
        y="60"
      />
      <path d="M20 76h88" stroke={ink.line} strokeWidth="2" />
      <rect fill={ink.strong} height="6" rx="3" width="56" x="30" y="88" />
      <rect fill={ink.muted} height="6" rx="3" width="68" x="30" y="102" />
      <rect fill={ink.muted} height="6" rx="3" width="44" x="30" y="116" />
      <rect
        fill={ink.paper}
        height="88"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="88"
        x="212"
        y="52"
      />
      <rect fill={ink.muted} height="8" rx="4" width="64" x="224" y="64" />
      <rect fill={ink.muted} height="8" rx="4" width="64" x="224" y="84" />
      <rect fill={ink.muted} height="8" rx="4" width="64" x="224" y="104" />
      <circle cx="280" cy="68" fill={ink.success} r="3" />
      <circle cx="280" cy="88" fill={ink.success} r="3" />
      <circle cx="280" cy="108" fill={ink.success} r="3" />
      <path
        d="M108 96h104"
        stroke={ink.primary}
        strokeDasharray="10 8"
        strokeWidth="3"
      />
      <rect fill={ink.primary} height="14" rx="4" width="22" x="132" y="89" />
      <rect fill={ink.primary} height="14" rx="4" width="22" x="170" y="89" />
      <path
        d="M138 16h34l12 12v34h-46z"
        fill={ink.paper}
        stroke={ink.line}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path d="M172 16v12h12" fill="none" stroke={ink.line} strokeWidth="2" />
      <rect fill={ink.primary} height="6" rx="3" width="20" x="146" y="34" />
      <rect fill={ink.muted} height="6" rx="3" width="30" x="146" y="44" />
      <rect fill={ink.muted} height="6" rx="3" width="24" x="146" y="52" />
    </ContentsIllustration>
  );
}
