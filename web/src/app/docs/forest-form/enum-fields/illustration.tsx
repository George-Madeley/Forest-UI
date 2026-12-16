import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** An enum's keys down the left, each turned into a labelled radio. */
export default function EnumFieldsIllustration() {
  return (
    <ContentsIllustration>
      {[52, 100, 148].map((cy, index) => (
        <g key={cy}>
          <rect
            fill={ink.muted}
            height="24"
            rx="4"
            width="96"
            x="32"
            y={cy - 12}
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width={index === 1 ? 56 : 72}
            x="42"
            y={cy - 3}
          />
          <path
            d={`M140 ${cy}h28m-7-7 7 7-7 7`}
            fill="none"
            stroke={ink.strong}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.5"
          />
          <circle
            cx="194"
            cy={cy}
            fill={ink.paper}
            r="10"
            stroke={index === 1 ? ink.primary : ink.strong}
            strokeWidth="2.5"
          />
          {index === 1 && <circle cx="194" cy={cy} fill={ink.primary} r="5" />}
          <rect
            fill={index === 1 ? ink.primary : ink.strong}
            height="6"
            rx="3"
            width={index === 1 ? 40 : 56}
            x="214"
            y={cy - 3}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
