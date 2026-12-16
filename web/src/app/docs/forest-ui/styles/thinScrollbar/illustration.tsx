import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A scrolling panel of lines with a thin scrollbar thumb.
 */
export default function ThinScrollbarIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="112"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="200"
        x="60"
        y="34"
      />
      {[54, 74, 94, 114, 134].map((y, index) => (
        <rect
          fill={ink.strong}
          height="6"
          key={y}
          rx="3"
          width={index % 2 ? 110 : 140}
          x="80"
          y={y}
        />
      ))}
      <rect fill={ink.line} height="92" rx="2" width="4" x="244" y="44" />
      <rect fill={ink.primary} height="36" rx="2" width="4" x="244" y="56" />
    </ContentsIllustration>
  );
}
