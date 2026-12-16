import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label beside a switch that is on, with a helper text under it. */
export default function FormSwitchIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="64" x="60" y="76" />
      <rect
        fill={ink.primarySoft}
        height="28"
        rx="14"
        width="64"
        x="160"
        y="66"
      />
      <circle cx="208" cy="80" fill={ink.primary} r="18" />
      <rect fill={ink.muted} height="6" rx="3" width="110" x="160" y="112" />
    </ContentsIllustration>
  );
}
