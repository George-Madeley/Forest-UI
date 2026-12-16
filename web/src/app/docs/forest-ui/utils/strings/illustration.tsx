import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Bar widths of the three words after their first letter. */
const words = [14, 18, 10];

/**
 * Lower-case words turned into title case: each word's first letter grows.
 *
 * @param props - The field's position and whether its words are title-cased.
 * @param props.x - Left edge of the field.
 * @param props.title - Draws each word's first letter as a capital.
 */
function Field({ x, title }: { x: number; title: boolean }) {
  return (
    <g>
      <rect
        fill={ink.paper}
        height="48"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="112"
        x={x}
        y="66"
      />
      {words.map((width, index) => {
        /** Left edge of the word. */
        const start =
          x +
          12 +
          words.slice(0, index).reduce((sum, w) => sum + w + 10 + 8, 0);
        return (
          <g key={index}>
            <rect
              fill={title ? ink.primary : ink.strong}
              height={title ? 16 : 8}
              rx="2"
              width="8"
              x={start}
              y={title ? 82 : 90}
            />
            <rect
              fill={ink.strong}
              height="8"
              rx="2"
              width={width}
              x={start + 10}
              y="90"
            />
          </g>
        );
      })}
    </g>
  );
}

/** Left edges of the byte pairs in the grouped serial number. */
const pairs = [106, 136, 166, 196];

/**
 * A field of lower-case words and the same words in title case, above a serial
 * number grouped in pairs, as `formatSerial` and `formatMacAddress` do.
 */
export default function StringsIllustration() {
  return (
    <ContentsIllustration>
      <Field title={false} x={28} />
      <path
        d="M148 90h20M160 82l8 8-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <Field title x={180} />
      <rect
        fill={ink.paper}
        height="26"
        rx="13"
        stroke={ink.line}
        strokeWidth="2"
        width="132"
        x="94"
        y="136"
      />
      {pairs.map((x, index) => (
        <g key={x}>
          <rect fill={ink.strong} height="10" rx="2" width="8" x={x} y="144" />
          <rect
            fill={ink.strong}
            height="10"
            rx="2"
            width="8"
            x={x + 10}
            y="144"
          />
          {index < pairs.length - 1 && (
            <circle cx={x + 24} cy="149" fill={ink.primary} r="2.5" />
          )}
        </g>
      ))}
    </ContentsIllustration>
  );
}
