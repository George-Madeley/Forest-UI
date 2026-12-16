import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A puzzle piece slotting into a field's frame, between its label and help. */
export default function CustomInputsIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="56" x="40" y="60" />
      <rect
        fill="none"
        height="56"
        rx="8"
        stroke={ink.line}
        strokeDasharray="6 6"
        strokeWidth="2"
        width="160"
        x="120"
        y="36"
      />
      <path
        d="M140 48h40a10 10 0 0 1 20 0h40v12a10 10 0 0 1 0 20v12h-100z"
        fill={ink.primarySoft}
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="2"
        transform="translate(-2 -4)"
      />
      <rect fill={ink.primary} height="6" rx="3" width="56" x="152" y="65" />
      <rect fill={ink.muted} height="6" rx="3" width="120" x="120" y="108" />
      <rect fill={ink.strong} height="8" rx="4" width="56" x="40" y="148" />
      <rect
        fill={ink.paper}
        height="34"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="160"
        x="120"
        y="135"
      />
    </ContentsIllustration>
  );
}
