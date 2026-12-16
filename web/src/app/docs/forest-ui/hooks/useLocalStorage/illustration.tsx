import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A value card kept in sync, both ways, with a local storage database.
 */
export default function UseLocalStorageIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="56"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="92"
        x="52"
        y="62"
      />
      <rect fill={ink.muted} height="6" rx="3" width="40" x="66" y="76" />
      <rect fill={ink.strong} height="8" rx="4" width="64" x="66" y="94" />
      <path
        d="M156 80h32M180 72l8 8-8 8M188 102h-32M164 94l-8 8 8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M200 52v76a34 10 0 0 0 68 0V52"
        fill={ink.paper}
        stroke={ink.primary}
        strokeWidth="2"
      />
      <path
        d="M200 77a34 10 0 0 0 68 0M200 102a34 10 0 0 0 68 0"
        fill="none"
        stroke={ink.primary}
        strokeWidth="2"
      />
      <ellipse
        cx="234"
        cy="52"
        fill={ink.primarySoft}
        rx="34"
        ry="10"
        stroke={ink.primary}
        strokeWidth="2"
      />
      {[0, 1, 2].map((index) => (
        <circle
          cx="254"
          cy={66 + index * 25}
          fill={ink.primary}
          key={index}
          r="3"
        />
      ))}
    </ContentsIllustration>
  );
}
