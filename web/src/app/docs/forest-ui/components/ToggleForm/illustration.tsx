import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A stack of form sections toggled by switches, with one section expanded. */
export default function ToggleFormIllustration() {
  return (
    <ContentsIllustration>
      {[
        { height: 24, on: false, y: 28 },
        { height: 64, on: true, y: 60 },
        { height: 24, on: false, y: 132 },
      ].map(({ height, on, y }) => (
        <g key={y}>
          <rect
            fill={ink.paper}
            height={height}
            rx="8"
            stroke={on ? ink.primary : ink.line}
            strokeWidth="2"
            width="192"
            x="64"
            y={y}
          />
          <rect
            fill={on ? ink.strong : ink.muted}
            height="6"
            rx="3"
            width={on ? 72 : 56}
            x="78"
            y={y + 9}
          />
          <rect
            fill={on ? ink.primary : ink.muted}
            height="14"
            rx="7"
            width="28"
            x="214"
            y={y + 5}
          />
          <circle
            cx={on ? 235 : 221}
            cy={y + 12}
            fill={on ? ink.onPrimary : ink.paper}
            r="5"
            stroke={on ? "none" : ink.line}
            strokeWidth="2"
          />
        </g>
      ))}
      {[0, 1].map((index) => (
        <g key={index}>
          <rect
            fill={ink.paper}
            height="24"
            rx="6"
            stroke={ink.line}
            strokeWidth="2"
            width="76"
            x={78 + index * 88}
            y="90"
          />
          <rect
            fill={ink.muted}
            height="6"
            rx="3"
            width="40"
            x={88 + index * 88}
            y="99"
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
