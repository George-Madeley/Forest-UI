import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A button whose hidden label is still announced.
 */
export default function VisuallyHiddenIllustration() {
  return (
    <ContentsIllustration>
      <circle cx="120" cy="90" fill={ink.primary} r="28" />
      <path
        d="M110 80l20 20m0-20-20 20"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeWidth="4"
      />
      <rect
        fill="none"
        height="30"
        rx="8"
        stroke={ink.line}
        strokeDasharray="6 6"
        strokeWidth="2"
        width="96"
        x="168"
        y="75"
      />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="184" y="87" />
    </ContentsIllustration>
  );
}
