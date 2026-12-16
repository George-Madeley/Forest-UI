import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label beside a select, open on a list of options. */
export default function FormSelectIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="64" x="40" y="40" />
      <rect
        fill={ink.paper}
        height="36"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="160"
        x="120"
        y="26"
      />
      <rect fill={ink.strong} height="6" rx="3" width="72" x="132" y="41" />
      <path
        d="M256 40l7 7 7-7"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="2.5"
      />
      <rect
        fill={ink.paper}
        height="92"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="160"
        x="120"
        y="70"
      />
      <rect fill={ink.primarySoft} height="28" width="156" x="122" y="72" />
      {[83, 113, 143].map((y, index) => (
        <rect
          fill={index === 0 ? ink.primary : ink.strong}
          height="6"
          key={y}
          rx="3"
          width={index === 1 ? 56 : 80}
          x="132"
          y={y}
        />
      ))}
    </ContentsIllustration>
  );
}
