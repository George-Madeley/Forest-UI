import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A navigation list with the current page highlighted, next to that page's
 * breadcrumb.
 */
export default function UseActivePageIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="100"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="92"
        x="48"
        y="40"
      />
      <rect
        fill={ink.primarySoft}
        height="20"
        rx="5"
        width="76"
        x="56"
        y="71"
      />
      <rect fill={ink.primary} height="20" rx="2" width="4" x="56" y="71" />
      {[48, 40, 56, 44].map((width, index) => (
        <rect
          fill={index === 1 ? ink.primary : ink.muted}
          height="6"
          key={index}
          rx="3"
          width={width}
          x="68"
          y={56 + index * 22}
        />
      ))}
      <path
        d="M140 81h20"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="100"
        rx="8"
        stroke={ink.primary}
        strokeWidth="2"
        width="112"
        x="160"
        y="40"
      />
      {[0, 1, 2].map((index) => (
        <rect
          fill={index === 2 ? ink.primary : ink.muted}
          height="6"
          key={index}
          rx="3"
          width="20"
          x={172 + index * 32}
          y="54"
        />
      ))}
      {[0, 1].map((index) => (
        <path
          d={`M${196 + index * 32} 53l4 4-4 4`}
          fill="none"
          key={index}
          stroke={ink.strong}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
        />
      ))}
      <rect fill={ink.strong} height="8" rx="4" width="60" x="172" y="76" />
      {[84, 72, 80].map((width, index) => (
        <rect
          fill={ink.muted}
          height="6"
          key={index}
          rx="3"
          width={width}
          x="172"
          y={96 + index * 14}
        />
      ))}
    </ContentsIllustration>
  );
}
