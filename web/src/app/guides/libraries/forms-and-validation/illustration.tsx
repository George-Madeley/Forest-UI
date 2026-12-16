import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A form with two valid fields, one invalid field and a submit button.
 */
export default function LibrariesFormsAndValidationIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="148"
        rx="12"
        stroke={ink.line}
        strokeWidth="2"
        width="180"
        x="70"
        y="16"
      />
      <rect fill={ink.strong} height="5" rx="2.5" width="40" x="86" y="28" />
      <rect
        fill="none"
        height="20"
        rx="5"
        stroke={ink.line}
        strokeWidth="2"
        width="148"
        x="86"
        y="38"
      />
      <rect fill={ink.strong} height="5" rx="2.5" width="40" x="86" y="66" />
      <rect
        fill="none"
        height="20"
        rx="5"
        stroke={ink.line}
        strokeWidth="2"
        width="148"
        x="86"
        y="76"
      />
      <rect fill={ink.strong} height="5" rx="2.5" width="40" x="86" y="104" />
      <rect
        fill="none"
        height="20"
        rx="5"
        stroke={ink.error}
        strokeWidth="2"
        width="148"
        x="86"
        y="114"
      />
      <rect fill={ink.muted} height="6" rx="3" width="70" x="94" y="45" />
      <rect fill={ink.muted} height="6" rx="3" width="56" x="94" y="83" />
      <rect fill={ink.muted} height="6" rx="3" width="80" x="94" y="121" />
      <circle cx="222" cy="48" fill={ink.success} r="7" />
      <path
        d="M218 48l3 3 5-6"
        fill="none"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <circle cx="222" cy="86" fill={ink.success} r="7" />
      <path
        d="M218 86l3 3 5-6"
        fill="none"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <circle cx="222" cy="124" fill={ink.error} r="7" />
      <path
        d="M222 120v5M222 128v0.5"
        stroke={ink.paper}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <rect fill={ink.primary} height="16" rx="5" width="56" x="178" y="142" />
      <rect fill={ink.onPrimary} height="4" rx="2" width="28" x="192" y="148" />
    </ContentsIllustration>
  );
}
