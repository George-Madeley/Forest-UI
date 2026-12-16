import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A package box dropping into a project folder.
 */
export default function InstallationIllustration() {
  return (
    <ContentsIllustration>
      <path
        d="M70 76h64l12 14h104v60H70z"
        fill={ink.paper}
        stroke={ink.line}
        strokeWidth="2"
      />
      <path d="M70 90h180" stroke={ink.line} strokeWidth="2" />
      <rect
        fill={ink.primarySoft}
        height="44"
        rx="6"
        width="60"
        x="130"
        y="24"
      />
      <rect
        fill="none"
        height="44"
        rx="6"
        stroke={ink.primary}
        strokeWidth="2"
        width="60"
        x="130"
        y="24"
      />
      <path d="M130 40h60M160 24v16" stroke={ink.primary} strokeWidth="2" />
      <path
        d="M160 76v28m-10-10 10 10 10-10"
        fill="none"
        stroke={ink.strong}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="3"
      />
      <rect fill={ink.muted} height="8" rx="4" width="120" x="100" y="124" />
    </ContentsIllustration>
  );
}
