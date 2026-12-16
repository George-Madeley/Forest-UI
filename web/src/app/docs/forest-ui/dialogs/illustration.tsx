import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A dialog with a title, text and two actions over an editor and a progress
 * dialog, on a dimmed page.
 */
export default function DialogsIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="120"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="232"
        x="44"
        y="30"
      />
      <rect fill={ink.strong} height="6" rx="3" width="56" x="60" y="44" />
      {[0, 1, 2, 3].map((index) => (
        <rect
          fill={ink.muted}
          height="6"
          key={index}
          rx="3"
          width={index % 2 ? 24 : 20}
          x="60"
          y={66 + index * 18}
        />
      ))}
      <rect fill={ink.muted} height="120" rx="10" width="232" x="44" y="30" />
      <rect
        fill={ink.paper}
        height="84"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="136"
        x="60"
        y="34"
      />
      {[
        [68, 20],
        [92, 30],
        [126, 16],
      ].map(([x, width]) => (
        <rect
          fill={ink.muted}
          height="3"
          key={x}
          rx="1"
          width={width}
          x={x}
          y="36.5"
        />
      ))}
      <rect
        fill={ink.paper}
        height="84"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="136"
        x="76"
        y="41"
      />
      <rect fill={ink.muted} height="3" rx="1.5" width="48" x="150" y="43.5" />
      <rect
        fill={ink.primary}
        height="3"
        rx="1.5"
        width="24"
        x="150"
        y="43.5"
      />
      <rect
        fill={ink.paper}
        height="84"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="136"
        x="92"
        y="48"
      />
      <rect fill={ink.strong} height="6" rx="3" width="64" x="106" y="62" />
      <rect fill={ink.muted} height="6" rx="3" width="108" x="106" y="78" />
      <rect fill={ink.muted} height="6" rx="3" width="80" x="106" y="90" />
      <rect
        fill="none"
        height="16"
        rx="4"
        stroke={ink.primary}
        strokeWidth="2"
        width="38"
        x="136"
        y="106"
      />
      <rect fill={ink.primary} height="4" rx="2" width="20" x="145" y="112" />
      <rect fill={ink.primary} height="18" rx="4" width="38" x="180" y="105" />
      <rect fill={ink.onPrimary} height="4" rx="2" width="20" x="189" y="112" />
    </ContentsIllustration>
  );
}
