import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A hook connected to the state it reads and the setter that updates it.
 */
export default function HooksIllustration() {
  return (
    <ContentsIllustration>
      <circle
        cx="100"
        cy="44"
        fill="none"
        r="7"
        stroke={ink.primary}
        strokeWidth="3"
      />
      <path
        d="M100 51v59a20 20 0 0 1-40 0v-14l-8 8"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <path
        d="M106 70h44M106 108h44"
        fill="none"
        stroke={ink.line}
        strokeLinecap="round"
        strokeWidth="2"
      />
      <rect
        fill={ink.paper}
        height="28"
        rx="6"
        stroke={ink.strong}
        strokeWidth="2"
        width="100"
        x="150"
        y="56"
      />
      <rect fill={ink.strong} height="6" rx="3" width="44" x="164" y="67" />
      <rect fill={ink.primary} height="28" rx="6" width="100" x="150" y="94" />
      <rect fill={ink.onPrimary} height="6" rx="3" width="56" x="164" y="105" />
      <path
        d="M254 108h6a4 4 0 0 0 4-4V74a4 4 0 0 0-4-4h-6M259 65l-5 5 5 5"
        fill="none"
        stroke={ink.primary}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </ContentsIllustration>
  );
}
