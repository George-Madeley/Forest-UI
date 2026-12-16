import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A tree of packages under a project, with a lockfile.
 */
export default function LibrariesPackageManagersIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.primarySoft}
        height="36"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="56"
        x="132"
        y="16"
      />
      <path d="M132 28h56M160 16v12" stroke={ink.primary} strokeWidth="2" />
      <path
        d="M160 52v18M76 70h168M76 70v14M160 70v14M244 70v14"
        fill="none"
        stroke={ink.line}
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="32"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="48"
        x="52"
        y="84"
      />
      <path d="M52 94h48M76 84v10" stroke={ink.line} strokeWidth="2" />
      <rect
        fill={ink.paper}
        height="32"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="48"
        x="136"
        y="84"
      />
      <path d="M136 94h48M160 84v10" stroke={ink.line} strokeWidth="2" />
      <rect
        fill={ink.paper}
        height="32"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="48"
        x="220"
        y="84"
      />
      <path d="M220 94h48M244 84v10" stroke={ink.line} strokeWidth="2" />
      <path d="M76 116v12M244 116v12" stroke={ink.line} strokeWidth="2" />
      <rect
        fill={ink.paper}
        height="26"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="40"
        x="56"
        y="128"
      />
      <rect
        fill={ink.paper}
        height="26"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="40"
        x="224"
        y="128"
      />
      <rect
        fill={ink.paper}
        height="40"
        rx="6"
        stroke={ink.line}
        strokeWidth="2"
        width="60"
        x="130"
        y="124"
      />
      <rect fill={ink.primary} height="14" rx="3" width="18" x="151" y="140" />
      <path
        d="M154 140v-5a6 6 0 0 1 12 0v5"
        fill="none"
        stroke={ink.primary}
        strokeWidth="2.5"
      />
    </ContentsIllustration>
  );
}
