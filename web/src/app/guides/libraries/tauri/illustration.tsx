import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A desktop window and a phone showing the same app, above a Rust gear.
 */
export default function LibrariesTauriIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="104"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="160"
        x="34"
        y="24"
      />
      <path d="M34 40h160" stroke={ink.line} strokeWidth="2" />
      <circle cx="44" cy="32" fill={ink.error} r="3" />
      <circle cx="54" cy="32" fill={ink.warning} r="3" />
      <circle cx="64" cy="32" fill={ink.success} r="3" />
      <rect fill={ink.primarySoft} height="74" width="36" x="42" y="46" />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="88" y="52" />
      <rect fill={ink.muted} height="6" rx="3" width="90" x="88" y="68" />
      <rect fill={ink.muted} height="6" rx="3" width="72" x="88" y="84" />
      <rect fill={ink.primary} height="12" rx="4" width="40" x="88" y="100" />
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="60"
        x="226"
        y="34"
      />
      <rect fill={ink.line} height="4" rx="2" width="16" x="248" y="40" />
      <rect fill={ink.strong} height="6" rx="3" width="40" x="236" y="54" />
      <rect fill={ink.muted} height="6" rx="3" width="32" x="236" y="68" />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="236" y="82" />
      <rect fill={ink.primary} height="12" rx="4" width="40" x="236" y="122" />
      <circle cx="114" cy="154" fill={ink.primary} r="14" />
      <circle cx="114" cy="154" fill={ink.paper} r="5" />
      <rect
        fill={ink.primary}
        height="8"
        rx="2"
        transform="rotate(0 114 154)"
        width="6"
        x="111"
        y="134"
      />
      <rect
        fill={ink.primary}
        height="8"
        rx="2"
        transform="rotate(45 114 154)"
        width="6"
        x="111"
        y="134"
      />
      <rect
        fill={ink.primary}
        height="8"
        rx="2"
        transform="rotate(90 114 154)"
        width="6"
        x="111"
        y="134"
      />
      <rect
        fill={ink.primary}
        height="8"
        rx="2"
        transform="rotate(135 114 154)"
        width="6"
        x="111"
        y="134"
      />
      <rect
        fill={ink.primary}
        height="8"
        rx="2"
        transform="rotate(180 114 154)"
        width="6"
        x="111"
        y="134"
      />
      <rect
        fill={ink.primary}
        height="8"
        rx="2"
        transform="rotate(225 114 154)"
        width="6"
        x="111"
        y="134"
      />
      <rect
        fill={ink.primary}
        height="8"
        rx="2"
        transform="rotate(270 114 154)"
        width="6"
        x="111"
        y="134"
      />
      <rect
        fill={ink.primary}
        height="8"
        rx="2"
        transform="rotate(315 114 154)"
        width="6"
        x="111"
        y="134"
      />
    </ContentsIllustration>
  );
}
