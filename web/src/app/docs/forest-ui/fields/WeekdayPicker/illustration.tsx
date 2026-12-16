import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A row of seven day buttons, with three days selected. */
export default function WeekdayPickerIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="40"
        rx="8"
        stroke={ink.line}
        strokeWidth="2"
        width="224"
        x="48"
        y="60"
      />
      {[0, 1, 2, 3, 4, 5, 6].map((index) => {
        /** Whether this day is selected. */
        const selected = index === 0 || index === 2 || index === 4;
        return (
          <g key={index}>
            {index > 0 && (
              <path
                d={`M${48 + index * 32} 60v40`}
                stroke={ink.line}
                strokeWidth="2"
              />
            )}
            {selected && (
              <rect
                fill={ink.primarySoft}
                height="36"
                width="30"
                x={49 + index * 32}
                y="62"
              />
            )}
            <rect
              fill={selected ? ink.primary : ink.muted}
              height="10"
              rx="2"
              width="10"
              x={59 + index * 32}
              y="75"
            />
          </g>
        );
      })}
    </ContentsIllustration>
  );
}
