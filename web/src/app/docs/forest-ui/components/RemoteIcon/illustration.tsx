import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** An SVG fetched from a URL and rendered as an icon. */
export default function RemoteIconIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M76 104h56a20 20 0 0 0 2-40 28 28 0 0 0-54-6 22 22 0 0 0-4 46z"
        fill={ink.paper}
        stroke={ink.line}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M96 76l-8 8 8 8M116 76l8 8-8 8M110 72l-8 24"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.paper}
        height="20"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="112"
        x="48"
        y="116"
      />
      <circle cx="60" cy="126" fill={ink.primary} r="4" />
      <rect fill={ink.muted} height="6" rx="3" width="80" x="70" y="123" />
      <path
        d="M168 88h28"
        stroke={ink.primary}
        strokeDasharray="4 5"
        strokeLinecap="round"
        strokeWidth="3"
      />
      <path
        d="M192 80l8 8-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect
        fill={ink.primarySoft}
        height="64"
        rx="10"
        stroke={ink.primary}
        strokeWidth="2"
        width="64"
        x="208"
        y="56"
      />
      <path
        d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z"
        fill={ink.primary}
        transform="translate(222 70) scale(1.5)"
      />
    </ContentsIllustration>
  );
}
