import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** Tiles of the 4 × 3 grid already saved for offline use. */
const saved = new Set([0, 1, 4, 5, 6, 9]);

/**
 * A grid of map tiles, some saved, with a download badge.
 */
export default function OfflineIllustration() {
  return (
    <ContentsIllustration>
      {Array.from({ length: 12 }, (_, index) => (
        <rect
          fill={saved.has(index) ? ink.primarySoft : ink.paper}
          height="34"
          key={index}
          rx="4"
          stroke={saved.has(index) ? ink.primary : ink.line}
          strokeWidth="2"
          width="34"
          x={76 + (index % 4) * 40}
          y={34 + Math.floor(index / 4) * 40}
        />
      ))}
      <circle cx="236" cy="124" fill={ink.primary} r="24" />
      <path
        d="M236 110v22M226 124l10 10 10-10M226 140h20"
        fill="none"
        stroke={ink.onPrimary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
    </ContentsIllustration>
  );
}
