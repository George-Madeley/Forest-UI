import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Messy lines becoming neatly aligned ones.
 */
export default function PrettierIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="100"
        x="40"
        y="34"
      />
      <rect fill={ink.muted} height="8" rx="4" width="70" x="56" y="52" />
      <rect fill={ink.muted} height="8" rx="4" width="40" x="76" y="70" />
      <rect fill={ink.muted} height="8" rx="4" width="64" x="62" y="88" />
      <rect fill={ink.muted} height="8" rx="4" width="30" x="84" y="106" />
      <rect fill={ink.muted} height="8" rx="4" width="56" x="58" y="124" />
      <path
        d="M148 90h24m-8-8 8 8-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.primary}
        strokeWidth="2"
        width="100"
        x="180"
        y="34"
      />
      <rect fill={ink.strong} height="8" rx="4" width="64" x="196" y="52" />
      <rect fill={ink.muted} height="8" rx="4" width="52" x="212" y="70" />
      <rect fill={ink.muted} height="8" rx="4" width="52" x="212" y="88" />
      <rect fill={ink.muted} height="8" rx="4" width="52" x="212" y="106" />
      <rect fill={ink.strong} height="8" rx="4" width="40" x="196" y="124" />
    </ContentsIllustration>
  );
}
