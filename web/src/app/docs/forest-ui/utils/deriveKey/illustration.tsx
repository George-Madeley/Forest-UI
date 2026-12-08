import Illustration, { ink } from "~/components/Illustration";

/** Angles of the gear's teeth, in degrees. */
const teeth = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * A key going through a gear that turns in a separate worker box, off the
 * main thread.
 */
export default function DeriveKeyIllustration() {
  return (
    <Illustration>
      <rect
        fill={ink.paper}
        height="44"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="72"
        x="20"
        y="68"
      />
      <circle
        cx="42"
        cy="90"
        fill="none"
        r="10"
        stroke={ink.strong}
        strokeWidth="4"
      />
      <path
        d="M52 90h30M72 90v8M78 90v6"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="4"
      />
      <path
        d="M100 90h18M110 82l8 8-8 8M202 90h18M212 82l8 8-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.primarySoft}
        height="104"
        rx="14"
        stroke={ink.primary}
        strokeDasharray="8 6"
        strokeWidth="3"
        width="72"
        x="124"
        y="38"
      />
      <g transform="translate(160 90)">
        {teeth.map((angle) => (
          <rect
            fill={ink.primary}
            height="12"
            key={angle}
            rx="2"
            transform={`rotate(${angle}) translate(-5 -26)`}
            width="10"
          />
        ))}
        <circle fill={ink.primary} r="20" />
        <circle fill={ink.paper} r="8" />
      </g>
      <rect
        fill={ink.paper}
        height="44"
        rx="10"
        stroke={ink.primary}
        strokeWidth="3"
        width="72"
        x="228"
        y="68"
      />
      {[0, 1, 2, 3].map((index) => (
        <rect
          fill={ink.primary}
          height="10"
          key={index}
          rx="2"
          width="10"
          x={240 + index * 13}
          y="85"
        />
      ))}
    </Illustration>
  );
}
