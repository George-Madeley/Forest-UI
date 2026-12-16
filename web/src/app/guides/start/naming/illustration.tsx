import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * Three name tags whose letters rise and fall like camelCase, PascalCase and
 * SCREAMING_SNAKE_CASE.
 */
export default function NamingIllustration() {
  return (
    <ContentsIllustration>
      <g>
        <rect
          fill={ink.paper}
          height="36"
          rx="18"
          stroke={ink.line}
          strokeWidth="2"
          width="180"
          x="70"
          y="18"
        />
        <rect fill={ink.strong} height="8" rx="2" width="30" x="94" y="36" />
        <rect fill={ink.primary} height="16" rx="2" width="10" x="128" y="28" />
        <rect fill={ink.strong} height="8" rx="2" width="34" x="142" y="36" />
        <rect fill={ink.primary} height="16" rx="2" width="10" x="180" y="28" />
        <rect fill={ink.strong} height="8" rx="2" width="30" x="194" y="36" />
      </g>
      <g>
        <rect
          fill={ink.paper}
          height="36"
          rx="18"
          stroke={ink.primary}
          strokeWidth="2"
          width="180"
          x="70"
          y="72"
        />
        <rect fill={ink.primary} height="16" rx="2" width="10" x="94" y="82" />
        <rect fill={ink.strong} height="8" rx="2" width="40" x="108" y="90" />
        <rect fill={ink.primary} height="16" rx="2" width="10" x="152" y="82" />
        <rect fill={ink.strong} height="8" rx="2" width="50" x="166" y="90" />
      </g>
      <g>
        <rect
          fill={ink.paper}
          height="36"
          rx="18"
          stroke={ink.line}
          strokeWidth="2"
          width="180"
          x="70"
          y="126"
        />
        <rect fill={ink.strong} height="16" rx="2" width="44" x="94" y="136" />
        <rect
          fill={ink.primary}
          height="3"
          rx="1.5"
          width="10"
          x="142"
          y="150"
        />
        <rect fill={ink.strong} height="16" rx="2" width="36" x="156" y="136" />
        <rect
          fill={ink.primary}
          height="3"
          rx="1.5"
          width="10"
          x="196"
          y="150"
        />
        <rect fill={ink.strong} height="16" rx="2" width="18" x="210" y="136" />
      </g>
    </ContentsIllustration>
  );
}
