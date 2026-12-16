import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label above a row of joined buttons, the middle one pressed. */
export default function FormToggleButtonGroupIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="72" x="40" y="56" />
      {[40, 120, 200].map((x, index) => (
        <g key={x}>
          <rect
            fill={index === 1 ? ink.primarySoft : ink.paper}
            height="44"
            stroke={index === 1 ? ink.primary : ink.line}
            strokeWidth="2"
            width="80"
            x={x}
            y="80"
          />
          <rect
            fill={index === 1 ? ink.primary : ink.strong}
            height="6"
            rx="3"
            width="44"
            x={x + 18}
            y="99"
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
