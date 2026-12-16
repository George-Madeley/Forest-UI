import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A label beside a row of stars, three filled. */
export default function FormRatingIllustration() {
  return (
    <ContentsIllustration>
      <rect fill={ink.strong} height="8" rx="4" width="64" x="32" y="96" />
      {[0, 1, 2, 3, 4].map((index) => (
        <path
          d="M0-16l4.7 9.5 10.5 1.5-7.6 7.4 1.8 10.4L0 7.9l-9.4 4.9 1.8-10.4-7.6-7.4 10.5-1.5z"
          fill={index < 3 ? ink.primary : ink.paper}
          key={index}
          stroke={index < 3 ? ink.primary : ink.strong}
          strokeLinejoin="round"
          strokeWidth="2"
          transform={`translate(${128 + index * 36} 100)`}
        />
      ))}
    </ContentsIllustration>
  );
}
