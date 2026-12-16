import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** FontAwesome glyphs rendered inside MUI-sized icon boxes. */
export default function AwesomeIconIllustration() {
  return (
    <ContentsIllustration>
      {[
        "M12 20.5s-8.5-5.2-8.5-11.2a4.5 4.5 0 0 1 8.5-2.1 4.5 4.5 0 0 1 8.5 2.1c0 6-8.5 11.2-8.5 11.2z",
        "M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z",
        "M4 2.5h2.5v19H4zM7.5 3.5h12l-3.5 5 3.5 5h-12z",
      ].map((glyph, index) => (
        <g key={glyph}>
          <rect
            fill={index === 1 ? ink.primarySoft : ink.paper}
            height="64"
            rx="10"
            stroke={index === 1 ? ink.primary : ink.line}
            strokeWidth="2"
            width="64"
            x={60 + index * 72}
            y="44"
          />
          <path
            d={glyph}
            fill={index === 1 ? ink.primary : ink.strong}
            transform={`translate(${74 + index * 72} 58) scale(1.5)`}
          />
          <rect
            fill={index === 1 ? ink.primary : ink.muted}
            height="6"
            rx="3"
            width="40"
            x={72 + index * 72}
            y="124"
          />
        </g>
      ))}
    </ContentsIllustration>
  );
}
