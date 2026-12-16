import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A label with an info button, a field beside it and a helper text under
 * the field, joined by a bracket to a link.
 */
export default function ControllerIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="64" x="40" y="70" />
      <circle cx="120" cy="74" fill={ink.primarySoft} r="9" />
      <rect fill={ink.primary} height="8" rx="1.5" width="3" x="118.5" y="72" />
      <rect
        fill={ink.paper}
        height="36"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="140"
        x="142"
        y="56"
      />
      <rect fill={ink.strong} height="6" rx="3" width="72" x="154" y="71" />
      <rect fill={ink.muted} height="6" rx="3" width="104" x="146" y="102" />
      <path
        d="M40 130h242M40 124v12M282 124v12M161 136v14"
        fill="none"
        stroke={ink.line}
        strokeWidth="2"
      />
      <circle cx="161" cy="154" fill={ink.primary} r="6" />
    </ContentsIllustration>
  );
}
