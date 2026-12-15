import GuideTrackOverview, {
  guideTrackMetadata,
} from "~/components/guides/GuideTrackOverview";

export const metadata = guideTrackMetadata("start");

export default function Page() {
  return <GuideTrackOverview track="start" />;
}
