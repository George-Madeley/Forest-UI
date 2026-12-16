import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A browser window with arrows measuring its width and height.
 */
export default function UseWindowSizeIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="84"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="168"
        x="68"
        y="36"
      />
      <path d="M68 56h168" stroke={ink.primary} strokeWidth="2" />
      {[0, 1, 2].map((index) => (
        <circle
          cx={80 + index * 10}
          cy="46"
          fill={index ? ink.muted : ink.primary}
          key={index}
          r="3"
        />
      ))}
      <rect fill={ink.muted} height="8" rx="4" width="96" x="118" y="42" />
      <rect fill={ink.strong} height="8" rx="4" width="64" x="84" y="70" />
      <rect fill={ink.muted} height="6" rx="3" width="120" x="84" y="88" />
      <rect fill={ink.muted} height="6" rx="3" width="92" x="84" y="102" />
      <path
        d="M222 112l8-8M214 112l16-16"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <path
        d="M68 138h168M76 132l-8 6 8 6M228 132l8 6-8 6M254 36v84M248 44l6-8 6 8M248 112l6 8 6-8"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
