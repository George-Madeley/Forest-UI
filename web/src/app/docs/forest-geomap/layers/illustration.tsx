import Illustration, { ink } from "~/components/Illustration";

/** Fill of each layer, bottom to top. */
const layers = [ink.muted, ink.primarySoft, ink.primary];

/**
 * Map layers stacked on top of each other.
 */
export default function LayersIllustration() {
  return (
    <Illustration>
      {layers.map((fill, index) => (
        <path
          d={`M160 ${82 - index * 26}l80 30-80 30-80-30z`}
          fill={fill}
          fillOpacity={index === 2 ? 0.85 : 1}
          key={index}
          stroke={ink.line}
          strokeLinejoin="round"
          strokeWidth="2"
        />
      ))}
    </Illustration>
  );
}
