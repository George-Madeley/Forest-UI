import GuideTrackOverview, {
  guideTrackMetadata,
} from "~/components/guides/GuideTrackOverview";

export const metadata = guideTrackMetadata("learn");

export default function Page() {
  return <GuideTrackOverview track="learn" />;
}
