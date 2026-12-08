import Illustration, { ink } from "~/components/Illustration";

/** Swatch colours, one per hue spaced evenly around the wheel. */
const swatches = [ink.primary, ink.success, ink.warning, ink.error, ink.info];

/**
 * A colour wheel with swatches spaced evenly round it, as `distinctHues`
 * spaces hues, around a seed it picks a colour from.
 */
export default function ColorsIllustration() {
  return (
    <Illustration>
      <circle
        cx="160"
        cy="90"
        fill="none"
        r="58"
        stroke={ink.muted}
        strokeWidth="12"
      />
      {swatches.map((color, index) => {
        /** Angle of the swatch, starting at the top. */
        const angle = ((index * 72 - 90) * Math.PI) / 180;
        return (
          <circle
            cx={160 + 58 * Math.cos(angle)}
            cy={90 + 58 * Math.sin(angle)}
            fill={color}
            key={index}
            r="14"
            stroke={ink.paper}
            strokeWidth="4"
          />
        );
      })}
      <circle
        cx="160"
        cy="90"
        fill={ink.paper}
        r="26"
        stroke={ink.line}
        strokeWidth="2"
      />
      <rect fill={ink.strong} height="6" rx="2" width="28" x="146" y="82" />
      <rect fill={ink.muted} height="6" rx="2" width="20" x="150" y="93" />
    </Illustration>
  );
}
