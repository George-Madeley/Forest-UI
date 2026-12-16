import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/** A form beside a notification that lists two of its fields. */
export default function NotificationsIllustration() {
  return (
    <ContentsIllustration>
      {[0, 1, 2].map((index) => (
        <rect
          fill={ink.paper}
          height="20"
          key={index}
          rx="5"
          stroke={index === 1 ? ink.line : ink.error}
          strokeWidth="2"
          width="110"
          x="40"
          y={40 + index * 36}
        />
      ))}
      <rect
        fill={ink.paper}
        height="84"
        rx="8"
        stroke={ink.error}
        strokeWidth="2"
        width="120"
        x="170"
        y="48"
      />
      <rect fill={ink.error} height="6" rx="3" width="70" x="182" y="60" />
      {[0, 1].map((index) => (
        <rect
          fill={ink.strong}
          height="5"
          key={index}
          rx="2.5"
          width="90"
          x="190"
          y={82 + index * 18}
        />
      ))}
    </ContentsIllustration>
  );
}
