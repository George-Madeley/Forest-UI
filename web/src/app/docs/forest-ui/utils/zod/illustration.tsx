import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Vertical positions of the form's fields. */
const fields = [48, 84, 120];

/**
 * A form whose fields feed a shield with a tick: each value is checked
 * against its schema.
 */
export default function ZodIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="124"
        rx="12"
        stroke={ink.line}
        strokeWidth="2"
        width="128"
        x="32"
        y="28"
      />
      {fields.map((y, index) => (
        <g key={y}>
          <rect
            fill={ink.paper}
            height="24"
            rx="6"
            stroke={index === 1 ? ink.error : ink.strong}
            strokeWidth="2"
            width="104"
            x="44"
            y={y - 8}
          />
          <rect
            fill={index === 1 ? ink.error : ink.muted}
            height="6"
            rx="2"
            width={index === 1 ? 36 : 56}
            x="54"
            y={y + 1}
          />
        </g>
      ))}
      <path
        d="M172 90h24M188 82l8 8-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M248 36l40 14v34c0 26-17 46-40 58-23-12-40-32-40-58V50z"
        fill={ink.primarySoft}
        stroke={ink.primary}
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M232 90l11 11 21-23"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="5"
      />
    </ContentsIllustration>
  );
}
