import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A file downloading into a tray, with its progress.
 */
export default function DownloadIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M90 32h30l14 14v46a6 6 0 0 1-6 6H90a6 6 0 0 1-6-6V38a6 6 0 0 1 6-6z"
        fill={ink.paper}
        stroke={ink.line}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M120 32v10a4 4 0 0 0 4 4h10"
        fill="none"
        stroke={ink.line}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      {[0, 1, 2].map((index) => (
        <rect
          fill={ink.muted}
          height="5"
          key={index}
          rx="2.5"
          width={index === 2 ? 20 : 30}
          x="94"
          y={56 + index * 11}
        />
      ))}
      <path
        d="M109 104v24M99 118l10 10 10-10"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M66 120v14a6 6 0 0 0 6 6h74a6 6 0 0 0 6-6v-14"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="56"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="96"
        x="168"
        y="62"
      />
      <rect fill={ink.strong} height="6" rx="3" width="52" x="182" y="76" />
      <rect fill={ink.muted} height="6" rx="3" width="68" x="182" y="96" />
      <rect fill={ink.primary} height="6" rx="3" width="44" x="182" y="96" />
    </ContentsIllustration>
  );
}
