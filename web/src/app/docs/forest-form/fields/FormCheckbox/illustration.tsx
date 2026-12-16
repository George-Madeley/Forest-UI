import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label beside a ticked checkbox, with a helper text under it. */
export default function FormCheckboxIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="64" x="60" y="76" />
      <rect fill={ink.primary} height="32" rx="6" width="32" x="160" y="64" />
      <path
        d="M168 80l6 6 12-12"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <rect fill={ink.muted} height="6" rx="3" width="110" x="160" y="112" />
    </ContentsIllustration>
  );
}
