import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A centred status block: a large icon above a heading and a caption. */
export default function IconStatusIllustration() {
  return (
    <ContentsIllustration>
      <circle cx="160" cy="68" fill={ink.primarySoft} r="32" />
      <circle
        cx="160"
        cy="68"
        fill="none"
        r="20"
        stroke={ink.primary}
        strokeWidth="3"
      />
      <path
        d="M150 68l7 7 13-14"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.strong} height="10" rx="5" width="120" x="100" y="112" />
      <rect fill={ink.muted} height="6" rx="3" width="160" x="80" y="132" />
      <rect fill={ink.muted} height="6" rx="3" width="104" x="108" y="144" />
    </ContentsIllustration>
  );
}
