import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A folded map with a route to a pin.
 */
export default function MapIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M70 44l60-14 60 14 60-14v106l-60 14-60-14-60 14z"
        fill={ink.paper}
        stroke={ink.line}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path d="M130 30v106M190 44v106" stroke={ink.line} strokeWidth="2" />
      <path
        d="M86 120c20-6 30-30 56-30s36 18 54-2 26-26 30-30"
        fill="none"
        stroke={ink.primary}
        strokeDasharray="6 6"
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path
        d="M226 70c-10-12-16-20-16-28a16 16 0 0 1 32 0c0 8-6 16-16 28z"
        fill={ink.primary}
      />
      <circle cx="226" cy="42" fill={ink.onPrimary} r="6" />
      <circle cx="86" cy="120" fill={ink.strong} r="6" />
    </ContentsIllustration>
  );
}
