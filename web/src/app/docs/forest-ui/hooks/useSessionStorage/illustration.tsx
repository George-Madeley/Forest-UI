import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A browser tab holding a value kept in sync with that tab's session storage.
 */
export default function UseSessionStorageIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M64 54V42a6 6 0 0 1 6-6h60a6 6 0 0 1 6 6v12"
        fill={ink.paper}
        stroke={ink.primary}
        strokeWidth="2"
      />
      <rect fill={ink.primary} height="6" rx="3" width="40" x="80" y="42" />
      <rect fill={ink.muted} height="12" rx="6" width="56" x="146" y="38" />
      <rect
        fill={ink.paper}
        height="92"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="224"
        x="48"
        y="54"
      />
      <path d="M65 54h70" stroke={ink.paper} strokeWidth="4" />
      <rect
        fill={ink.paper}
        height="44"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="76"
        x="68"
        y="78"
      />
      <rect fill={ink.muted} height="6" rx="3" width="32" x="80" y="88" />
      <rect fill={ink.strong} height="8" rx="4" width="52" x="80" y="104" />
      <path
        d="M154 92h26M174 86l6 6-6 6M180 110h-26M160 104l-6 6 6 6"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M194 80v40a26 8 0 0 0 52 0V80"
        fill={ink.primarySoft}
        stroke={ink.primary}
        strokeWidth="2"
      />
      <path
        d="M194 100a26 8 0 0 0 52 0"
        fill="none"
        stroke={ink.primary}
        strokeWidth="2"
      />
      <ellipse
        cx="220"
        cy="80"
        fill={ink.paper}
        rx="26"
        ry="8"
        stroke={ink.primary}
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
