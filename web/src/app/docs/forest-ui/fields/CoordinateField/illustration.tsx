import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Latitude and longitude fields next to a globe with a dropped pin. */
export default function CoordinateFieldIllustration() {
  return (
    <ContentsIllustration>
      {[0, 1].map((index) => (
        <g key={index}>
          <rect
            fill={ink.paper}
            height="40"
            rx="8"
            stroke={index === 0 ? ink.primary : ink.line}
            strokeWidth="2"
            width="160"
            x="44"
            y={42 + index * 56}
          />
          <rect
            fill={ink.paper}
            height="8"
            width="40"
            x="54"
            y={38 + index * 56}
          />
          <rect
            fill={index === 0 ? ink.primary : ink.muted}
            height="6"
            rx="3"
            width="32"
            x="58"
            y={39 + index * 56}
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="22"
            x="58"
            y={59 + index * 56}
          />
          <circle
            cx="86"
            cy={56 + index * 56}
            fill="none"
            r="3"
            stroke={ink.strong}
            strokeWidth="2"
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="18"
            x="96"
            y={59 + index * 56}
          />
          <path
            d={`M118 ${55 + index * 56}v6`}
            stroke={ink.strong}
            strokeLinecap="round"
            strokeWidth="3"
          />
          <rect
            fill={ink.strong}
            height="6"
            rx="3"
            width="22"
            x="126"
            y={59 + index * 56}
          />
          <rect
            fill={index === 0 ? ink.primary : ink.muted}
            height="6"
            rx="3"
            width="12"
            x="180"
            y={59 + index * 56}
          />
        </g>
      ))}
      <circle
        cx="246"
        cy="98"
        fill={ink.paper}
        r="34"
        stroke={ink.line}
        strokeWidth="2"
      />
      <ellipse
        cx="246"
        cy="98"
        fill="none"
        rx="14"
        ry="34"
        stroke={ink.muted}
        strokeWidth="2"
      />
      <path
        d="M212 98h68M217 80h58M217 116h58"
        stroke={ink.muted}
        strokeWidth="2"
      />
      <path
        d="M254 92s-14-12-14-24a14 14 0 0 1 28 0c0 12-14 24-14 24z"
        fill={ink.primary}
      />
      <circle cx="254" cy="68" fill={ink.onPrimary} r="5" />
    </ContentsIllustration>
  );
}
