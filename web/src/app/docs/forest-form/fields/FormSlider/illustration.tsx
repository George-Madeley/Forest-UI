import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label above a slider's track with marks and a thumb. */
export default function FormSliderIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="88" x="40" y="56" />
      <rect fill={ink.muted} height="6" rx="3" width="240" x="40" y="105" />
      <rect fill={ink.primary} height="6" rx="3" width="150" x="40" y="105" />
      {[40, 100, 160, 220, 280].map((x) => (
        <circle cx={x} cy="108" fill={ink.paper} key={x} r="2" />
      ))}
      <circle cx="190" cy="108" fill={ink.primary} r="12" />
      <rect fill={ink.strong} height="6" rx="3" width="120" x="40" y="140" />
    </ContentsIllustration>
  );
}
