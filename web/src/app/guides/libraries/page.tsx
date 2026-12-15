import GuideTrackOverview, {
  guideTrackMetadata,
} from "~/components/guides/GuideTrackOverview";

export const metadata = guideTrackMetadata("libraries");

export default function Page() {
  return <GuideTrackOverview track="libraries" />;
}
