import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A grid of simple MUI-standard icon glyphs with one selected. */
export default function IconsIllustration() {
  return (
    <ContentsIllustration>
      {[
        "M3 11l9-8 9 8M6 9v11h12V9",
        "M16 10a6 6 0 1 1-12 0a6 6 0 1 1 12 0M15 15l5 5",
        "M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",
        "M12 20s-8-5-8-11a4 4 0 0 1 8-1a4 4 0 0 1 8 1c0 6-8 11-8 11z",
        "M3 6h18v12H3zM3 6l9 7 9-7",
        "M12 12a4 4 0 1 0 0-8a4 4 0 1 0 0 8M4 21a8 8 0 0 1 16 0",
        "M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12zM12 11.5a2.5 2.5 0 1 0 0-5a2.5 2.5 0 1 0 0 5",
        "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
        "M4 12l5 5L20 6",
        "M12 4v16M4 12h16",
      ].map((glyph, index) => (
        <g key={glyph}>
          <rect
            fill={index === 7 ? ink.primarySoft : ink.paper}
            height="40"
            rx="8"
            stroke={index === 7 ? ink.primary : ink.line}
            strokeWidth="2"
            width="40"
            x={50 + (index % 5) * 46}
            y={index < 5 ? 42 : 98}
          />
          <path
            d={glyph}
            fill="none"
            stroke={index === 7 ? ink.primary : ink.strong}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            transform={`translate(${58 + (index % 5) * 46} ${index < 5 ? 50 : 106})`}
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
