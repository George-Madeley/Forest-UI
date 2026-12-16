import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label beside a column of checkboxes, two ticked. */
export default function FormCheckboxGroupIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="56" x="40" y="44" />
      {[48, 92, 136].map((cy, index) => (
        <g key={cy}>
          <rect
            fill={index === 1 ? ink.paper : ink.primary}
            height="22"
            rx="4"
            stroke={index === 1 ? ink.strong : ink.primary}
            strokeWidth="2.5"
            width="22"
            x="123"
            y={cy - 11}
          />
          {index !== 1 && (
            <path
              d={`M128 ${cy}l5 5 9-10`}
              fill="none"
              stroke={ink.onPrimary}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            />
          )}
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
