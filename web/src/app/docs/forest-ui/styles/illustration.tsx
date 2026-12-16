import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Palette swatches and a paintbrush.
 */
export default function StylesIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="100"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="140"
        x="60"
        y="40"
      />
      {[
        ink.primary,
        ink.primarySoft,
        ink.info,
        ink.success,
        ink.warning,
        ink.error,
      ].map((fill, index) => (
        <rect
          fill={fill}
          height="32"
          key={index}
          rx="8"
          width="32"
          x={74 + (index % 3) * 40}
          y={54 + Math.floor(index / 3) * 40}
        />
      ))}
      <g transform="rotate(30 236 90)">
        <rect fill={ink.strong} height="52" rx="5" width="10" x="231" y="36" />
        <rect fill={ink.muted} height="14" rx="2" width="16" x="228" y="88" />
        <path
          d="M228 102h16v12c0 8-4 14-8 18-4-4-8-10-8-18z"
          fill={ink.primary}
        />
      </g>
    </ContentsIllustration>
  );
}
