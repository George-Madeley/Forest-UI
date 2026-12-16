import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A click firing on an element, signalling a callback.
 */
export default function UseEventListenerIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="72"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="104"
        x="48"
        y="54"
      />
      <rect fill={ink.strong} height="8" rx="4" width="56" x="62" y="68" />
      <rect fill={ink.muted} height="6" rx="3" width="76" x="62" y="86" />
      <rect fill={ink.muted} height="6" rx="3" width="48" x="62" y="100" />
      <path
        d="M118 38l-4-8M128 36l4-8M136 44l8-4M110 46l-8-4"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M120 46l24 56 7-21 21-7z"
        fill={ink.paper}
        stroke={ink.strong}
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <path
        d="M168 90h26M186 82l8 8-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.primarySoft}
        height="56"
        rx="10"
        stroke={ink.primary}
        strokeWidth="2"
        width="68"
        x="204"
        y="62"
      />
      <path
        d="M226 76c-6 0-6 2-6 7s-1 7-5 7c4 0 5 2 5 7s0 7 6 7M250 76c6 0 6 2 6 7s1 7 5 7c-4 0-5 2-5 7s0 7-6 7"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.primary} height="6" rx="3" width="12" x="232" y="87" />
    </ContentsIllustration>
  );
}
