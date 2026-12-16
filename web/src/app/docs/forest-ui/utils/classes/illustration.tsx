import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A utility class and a consumer's class joining on one element.
 */
export default function ClassesIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="32"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="96"
        x="40"
        y="40"
      />
      <rect fill={ink.primary} height="6" rx="3" width="64" x="56" y="53" />
      <rect
        fill={ink.paper}
        height="32"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="96"
        x="184"
        y="40"
      />
      <rect fill={ink.success} height="6" rx="3" width="48" x="208" y="53" />
      <path
        d="M88 76v20l72 16M232 76v20l-72 16"
        fill="none"
        stroke={ink.line}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="32"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="160"
        x="80"
        y="112"
      />
      <rect fill={ink.primary} height="6" rx="3" width="64" x="96" y="125" />
      <rect fill={ink.success} height="6" rx="3" width="48" x="168" y="125" />
    </ContentsIllustration>
  );
}
