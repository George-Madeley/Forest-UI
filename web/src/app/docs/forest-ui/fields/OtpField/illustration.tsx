import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Six code boxes, the first three filled and the fourth focused.
 */
export default function OtpFieldIllustration() {
  return (
    <ContentsIllustration>
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <rect
          fill={ink.paper}
          height="56"
          key={index}
          rx="8"
          stroke={index === 3 ? ink.primary : ink.strong}
          strokeWidth={index === 3 ? 3 : 2}
          width="36"
          x={52 + index * 38.4}
          y="62"
        />
      ))}
      {[0, 1, 2].map((index) => (
        <circle
          cx={70 + index * 38.4}
          cy="90"
          fill={ink.strong}
          key={index}
          r="6"
        />
      ))}
      <rect fill={ink.primary} height="24" rx="1" width="2" x="184.2" y="78" />
    </ContentsIllustration>
  );
}
