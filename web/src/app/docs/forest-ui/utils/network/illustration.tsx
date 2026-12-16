import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A house and a device inside a dashed local-network boundary, linked to each
 * other, and a globe outside it.
 */
export default function NetworkIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.primarySoft}
        height="124"
        rx="18"
        stroke={ink.primary}
        strokeDasharray="8 6"
        strokeWidth="3"
        width="172"
        x="24"
        y="28"
      />
      <path
        d="M52 88l26-22 26 22v34H52z"
        fill={ink.paper}
        stroke={ink.strong}
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.primary} height="20" rx="2" width="14" x="71" y="102" />
      <path
        d="M104 106h40"
        stroke={ink.strong}
        strokeDasharray="4 4"
        strokeLinecap="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="40"
        rx="8"
        stroke={ink.strong}
        strokeWidth="3"
        width="32"
        x="146"
        y="86"
      />
      <circle cx="162" cy="100" fill={ink.primary} r="5" />
      <rect fill={ink.muted} height="4" rx="2" width="16" x="154" y="114" />
      <circle
        cx="256"
        cy="90"
        fill={ink.paper}
        r="34"
        stroke={ink.strong}
        strokeWidth="3"
      />
      <path
        d="M222 90h68M256 56c-18 20-18 48 0 68M256 56c18 20 18 48 0 68M228 72h56M228 108h56"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
