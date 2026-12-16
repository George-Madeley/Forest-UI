import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * One operation forking into two outcomes: a card holding a value with a tick,
 * and a card holding an error with a cross.
 */
export default function ResultIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.primarySoft}
        height="44"
        rx="10"
        stroke={ink.primary}
        strokeWidth="3"
        width="56"
        x="40"
        y="68"
      />
      <path
        d="M58 90h20M72 84l6 6-6 6"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M96 90h24q12 0 18-12l8-16q6-12 18-12h12M120 90q12 0 18 12l8 16q6 12 18 12h12"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="3"
      />
      {[
        { y: 28, color: ink.success, mark: "M196 50l7 7 13-14" },
        { y: 108, color: ink.error, mark: "M197 123l16 16M213 123l-16 16" },
      ].map(({ y, color, mark }) => (
        <g key={y}>
          <rect
            fill={ink.paper}
            height="44"
            rx="10"
            stroke={ink.line}
            strokeWidth="2"
            width="104"
            x="180"
            y={y}
          />
          <path
            d={mark}
            fill="none"
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
          <rect
            fill={ink.strong}
            height="8"
            rx="2"
            width="40"
            x="228"
            y={y + 14}
          />
          <rect
            fill={ink.muted}
            height="8"
            rx="2"
            width="28"
            x="228"
            y={y + 26}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
