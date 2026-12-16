import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label beside a column of radios, the first chosen. */
export default function FormRadioGroupIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="56" x="40" y="44" />
      {[48, 92, 136].map((cy, index) => (
        <g key={cy}>
          <circle
            cx="134"
            cy={cy}
            fill={ink.paper}
            r="11"
            stroke={index === 0 ? ink.primary : ink.strong}
            strokeWidth="2.5"
          />
          {index === 0 && <circle cx="134" cy={cy} fill={ink.primary} r="6" />}
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width={index === 1 ? 64 : 88}
            x="156"
            y={cy - 3}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
