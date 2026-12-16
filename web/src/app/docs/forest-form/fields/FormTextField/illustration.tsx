import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label beside an outlined text field, with a helper text under it. */
export default function FormTextFieldIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="64" x="40" y="76" />
      <rect
        fill={ink.paper}
        height="44"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="160"
        x="120"
        y="58"
      />
      <rect fill={ink.strong} height="6" rx="3" width="88" x="134" y="77" />
      <rect fill={ink.primary} height="18" width="2" x="228" y="71" />
      <rect fill={ink.muted} height="6" rx="3" width="120" x="134" y="114" />
    </ContentsIllustration>
  );
}
