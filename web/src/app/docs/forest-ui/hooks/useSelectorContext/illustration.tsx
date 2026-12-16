import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Vertical centres of the three consumers. */
const consumers = [42, 90, 138];

/**
 * A store with three fields, each wired to a consumer; only the wire and
 * consumer of the changed field are lit.
 */
export default function UseSelectorContextIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="132"
        rx="12"
        stroke={ink.line}
        strokeWidth="2"
        width="88"
        x="40"
        y="24"
      />
      {consumers.map((y, index) => {
        /** Whether this field changed. */
        const active = index === 1;
        return (
          <g key={y}>
            <rect
              fill={active ? ink.primary : ink.muted}
              height="12"
              rx="3"
              width="56"
              x="56"
              y={y - 6}
            />
            <path
              d={`M128 ${y}h72`}
              stroke={active ? ink.primary : ink.line}
              strokeDasharray={active ? undefined : "4 6"}
              strokeLinecap="round"
              strokeWidth="3"
            />
            <rect
              fill={active ? ink.primarySoft : ink.paper}
              height="32"
              rx="8"
              stroke={active ? ink.primary : ink.line}
              strokeWidth={active ? 3 : 2}
              width="72"
              x="208"
              y={y - 16}
            />
            <rect
              fill={active ? ink.primary : ink.strong}
              height="8"
              rx="2"
              width="40"
              x="224"
              y={y - 4}
            />
          </g>
        );
      })}
    </ContentsIllustration>
  );
}
