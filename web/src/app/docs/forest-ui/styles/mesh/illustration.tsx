import ContentsIllustration, {
  ink,
} from "~/components/contents/ContentsIllustration";

/**
 * A mesh background: soft overlapping blobs of colour on a surface.
 */
export default function MeshIllustration() {
  return (
    <ContentsIllustration>
      <rect
        fill={ink.paper}
        height="116"
        rx="10"
        stroke={ink.line}
        strokeWidth="2"
        width="200"
        x="60"
        y="32"
      />
      <circle cx="108" cy="72" fill={ink.primary} fillOpacity="0.45" r="30" />
      <circle cx="196" cy="66" fill={ink.primarySoft} r="28" />
      <circle cx="160" cy="104" fill={ink.primarySoft} r="36" />
      <circle cx="216" cy="116" fill={ink.primary} fillOpacity="0.35" r="24" />
      <circle cx="98" cy="118" fill={ink.primarySoft} r="22" />
      <circle cx="150" cy="62" fill={ink.primary} fillOpacity="0.25" r="22" />
    </ContentsIllustration>
  );
}
